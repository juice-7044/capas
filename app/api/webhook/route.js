import { NextResponse } from 'next/server'
import { Composio } from '@composio/core'

/**
 * Saves website form submissions to Salesforce through Composio. People already
 * in Salesforce (contact or lead, matched by email) get a note listing
 * everything submitted; anyone new becomes a lead with it in the description.
 *
 * New people are leads, not contacts, because creating a contact also creates a
 * household account, which fails: an installed package requires an email on it.
 *
 * Required environment variables:
 *   COMPOSIO_API_KEY
 *   SALESFORCE_CONNECTED_ACCOUNT_ID
 * Optional:
 *   COMPOSIO_USER_ID  The Composio user that owns the connected account.
 *
 * Responds { ok: true } only once the submission is saved, so the forms can
 * tell visitors when it was not.
 */
const MAX_FIELDS = 30
const MAX_LENGTH = 5000
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fail = (error, status) => NextResponse.json({ ok: false, error }, { status })

const normalize = (key) => key.toLowerCase().replace(/[^a-z0-9]/g, '')

/** Run a Composio tool, matching our argument names to the tool's own schema. */
async function run(composio, slug, values) {
  const tool = await composio.tools.getRawComposioToolBySlug(slug)
  const args = {}
  for (const name of Object.keys(tool.inputParameters?.properties ?? {})) {
    const value = values[normalize(name)]
    if (value) args[name] = value
  }
  const missing = (tool.inputParameters?.required ?? []).filter((name) => !(name in args))
  if (missing.length) throw new Error(`${slug} needs: ${missing.join(', ')}`)

  const result = await composio.tools.execute(slug, {
    connectedAccountId: process.env.SALESFORCE_CONNECTED_ACCOUNT_ID,
    userId: process.env.COMPOSIO_USER_ID,
    version: tool.version,
    arguments: args,
  })
  if (!result.successful) throw new Error(`${slug} failed: ${result.error}`)
  return { data: result.data, args }
}

/** Every object nested anywhere in a tool response. */
function objectsIn(value) {
  if (!value || typeof value !== 'object') return []
  const nested = Object.values(value).flatMap(objectsIn)
  return Array.isArray(value) ? nested : [value, ...nested]
}

/** Salesforce record IDs start with a prefix that identifies the record type. */
const CONTACT = '003'
const LEAD = '00Q'
const idOf = (record, prefix) =>
  [record.Id, record.id].find((id) => typeof id === 'string' && id.startsWith(prefix))

/** Find a record by email. Search is a partial match, so check for this exact email. */
async function findByEmail(composio, slug, prefix, email) {
  const { data } = await run(composio, slug, { email })
  const match = objectsIn(data).find(
    (record) =>
      idOf(record, prefix) &&
      !record.IsConverted &&
      String(record.Email ?? record.email ?? '').toLowerCase() === email.toLowerCase(),
  )
  return match && idOf(match, prefix)
}

export async function POST(request) {
  let body
  try {
    body = await request.json()
  } catch {
    return fail('Invalid request.', 400)
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return fail('Invalid request.', 400)

  // Hidden field that people never see; bots fill it in.
  if (body._hp) return NextResponse.json({ ok: true })

  const fields = Object.fromEntries(
    Object.entries(body)
      .filter(([key, value]) => key !== '_hp' && typeof value === 'string' && value.trim())
      .slice(0, MAX_FIELDS)
      .map(([key, value]) => [key.slice(0, 100), value.trim().slice(0, MAX_LENGTH)]),
  )
  const { formName = 'Website form', ...answers } = fields
  const email = answers.email || ''
  if (!EMAIL_RE.test(email)) return fail('Please enter a valid email address.', 400)

  if (!process.env.COMPOSIO_API_KEY || !process.env.SALESFORCE_CONNECTED_ACCOUNT_ID) {
    console.error('Form not saved: COMPOSIO_API_KEY or SALESFORCE_CONNECTED_ACCOUNT_ID is not set.')
    return fail('This form is not available right now.', 503)
  }

  const [first, ...rest] = (answers.name || '').split(/\s+/)
  const firstName = answers.firstName || first || ''
  // Salesforce requires a last name.
  const lastName = answers.lastName || rest.join(' ') || 'Unknown'

  try {
    const composio = new Composio({ apiKey: process.env.COMPOSIO_API_KEY, allowTracking: false })

    const title = `Webform: ${formName}`.slice(0, 80)
    const note = Object.entries(answers)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n')

    // Existing records are left as they are: this form is public, so it must
    // not be able to overwrite CRM records. New details go in the note.
    let id =
      (await findByEmail(composio, 'SALESFORCE_SEARCH_CONTACTS', CONTACT, email)) ||
      (await findByEmail(composio, 'SALESFORCE_SEARCH_LEADS', LEAD, email))

    if (!id) {
      const { data, args } = await run(composio, 'SALESFORCE_CREATE_LEAD', {
        firstname: firstName,
        lastname: lastName,
        // Salesforce requires a company; this is its convention for individuals.
        company: answers.company || '[not provided]',
        email,
        phone: answers.phone,
        postalcode: answers.zip,
        leadsource: 'Web',
        description: `${title}\n${note}`,
      })
      // The description already holds the message, so no note is needed.
      if (Object.keys(args).some((name) => normalize(name) === 'description')) {
        return NextResponse.json({ ok: true })
      }
      id = objectsIn(data)
        .map((record) => idOf(record, LEAD))
        .find(Boolean)
      if (!id) throw new Error('Lead was created but no ID came back.')
    }

    await run(composio, 'SALESFORCE_CREATE_NOTE', { parentid: id, title, body: note, content: note })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Form not saved to Salesforce:', error)
    return fail('Your message could not be sent.', 502)
  }
}
