import { SITE } from '@/lib/site'

export const SUBMIT_ERROR = `Sorry, that didn\u2019t go through. Please email us at ${SITE.email} instead.`

/** Send a form to the server. Resolves to true only when it was saved. */
export async function submitForm(formName: string, fields: Record<string, unknown>) {
  try {
    const res = await fetch('/api/webhook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...fields, formName }),
    })
    const json = await res.json()
    return res.ok && json.ok === true
  } catch {
    return false
  }
}
