import { SITE } from '@/lib/site'

/**
 * Confirmation emails to visitors, by the form name each form submits (LeadForm
 * uses its page's path). A form with no entry sends none.
 */
const CONFIRMATIONS: Record<string, { subject: string; body: string[] }> = {
  Newsletter: {
    subject: 'You\u2019re on the list',
    body: [
      'Thank you for signing up. We\u2019ll send you news of The Children\u2019s Legacy, our studio and the people behind both, and only when it matters.',
      'If you didn\u2019t sign up, or change your mind, reply to this email and we\u2019ll take you off the list.',
    ],
  },
  '/contact': {
    subject: 'We got your message',
    body: [
      'Thank you for writing to us. Your message arrived, and a real person will read it and get back to you.',
    ],
  },
}

/**
 * The confirmation for a form, or null if it has none. Anyone can type any name
 * and address into a form, so only a plain first name is ever repeated back.
 */
export function confirmationFor(formName: string, firstName: string) {
  const email = Object.hasOwn(CONFIRMATIONS, formName) ? CONFIRMATIONS[formName] : null
  if (!email) return null
  const name = /^[\p{L}\p{M}'\u2019-]{1,30}$/u.test(firstName) ? firstName : ''
  return {
    subject: name ? `${email.subject}, ${name}` : email.subject,
    text: [name ? `Hi ${name},` : 'Hello,', ...email.body, SITE.name].join('\n\n'),
  }
}
