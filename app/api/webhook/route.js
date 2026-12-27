import { NextResponse } from 'next/server'
import { Composio } from '@composio/core'

/**
 * Saves website form submissions to Salesforce through Composio: finds or
 * creates a contact by email, then attaches a note listing everything submitted.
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
  return result.data
}

/** Every object nested anywhere in a tool response. */
function objectsIn(value) {
  if (!value || typeof value !== 'object') return []
  const nested = Object.values(value).flatMap(objectsIn)
  return Array.isArray(value) ? nested : [value, ...nested]
}

/** Salesforce contact IDs always start with 003. */
const contactId = (record) =>
  [record.Id, record.id].find((id) => typeof id === 'string' && id.startsWith('003'))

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

    // Search is a partial match, so only accept a contact with this exact email.
    const found = await run(composio, 'SALESFORCE_SEARCH_CONTACTS', { email })
    const existing = objectsIn(found).find(
      (record) =>
        contactId(record) &&
        String(record.Email ?? record.email ?? '').toLowerCase() === email.toLowerCase(),
    )

    // Existing contacts are left as they are: this form is public, so it must
    // not be able to overwrite CRM records. New details go in the note.
    let id = existing && contactId(existing)
    if (!id) {
      const created = await run(composio, 'SALESFORCE_CREATE_CONTACT', {
        firstname: firstName,
        lastname: lastName,
        email,
        phone: answers.phone,
        mailingpostalcode: answers.zip,
      })
      id = objectsIn(created).map(contactId).find(Boolean)
      if (!id) throw new Error('Contact was created but no ID came back.')
    }

    const note = Object.entries(answers)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n')
    await run(composio, 'SALESFORCE_CREATE_NOTE', {
      parentid: id,
      title: `Webform: ${formName}`.slice(0, 80),
      body: note,
      content: note,
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Form not saved to Salesforce:', error)
    return fail('Your message could not be sent.', 502)
  }
}
