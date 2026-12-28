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
  '/partnerships': {
    subject: 'Thank you for your interest in The Children\u2019s Legacy',
    body: [
      'Thank you for asking about sponsoring The Children\u2019s Legacy. Our partnerships lead will reach out within two business days with the pitch deck and a few times to talk.',
      'If there\u2019s something you\u2019d like us to cover, reply to this email and tell us.',
    ],
  },
  '/board': {
    subject: 'Thank you for offering your skills',
    body: [
      'Thank you for your interest in joining our board. A current board member will reach out to talk through where your skills fit best.',
    ],
  },
  '/teachers': {
    subject: 'We got your teaching application',
    body: [
      'Thank you for applying to teach with us. The roles open as funding and space come through, so we don\u2019t have dates yet. We\u2019ll be in touch as we schedule auditions and demo lessons for your discipline.',
    ],
  },
  '/programs': {
    subject: 'You\u2019re on the class waitlist',
    body: [
      'Thank you for joining the waitlist. No classes are running today, and we\u2019ll write to you when they open. Waitlist families get first pick of times, and tuition is always free.',
    ],
  },
  "The Children's Legacy waitlist": {
    subject: 'You\u2019re on the list for The Children\u2019s Legacy',
    body: [
      'Thank you for joining the waitlist. We\u2019re raising the money for the next run, and the theater and dates aren\u2019t set yet. You\u2019ll be among the first to hear when they are.',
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
    subject: email.subject,
    text: [name ? `Hi ${name},` : 'Hello,', ...email.body, SITE.name].join('\n\n'),
  }
}
