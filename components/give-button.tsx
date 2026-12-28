import { SITE, playGiveUrl } from '@/lib/site'
import { cn } from '@/lib/utils'

/**
 * Gives to the play. Until SITE.playZeffyUrl is set, it opens an email instead,
 * so gifts for the play never land in the studio's donation form.
 */
export function GiveButton({
  amount,
  monthly = false,
  className,
}: {
  amount: number
  monthly?: boolean
  className?: string
}) {
  const online = SITE.playZeffyUrl !== ''

  return (
    <>
      <a
        href={playGiveUrl(amount, monthly)}
        {...(online ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={cn(
          'btn-green mt-5 flex w-full items-center justify-center rounded-full py-3.5 text-base font-semibold transition-transform hover:scale-[1.01]',
          className,
        )}
      >
        Give ${amount}
        {monthly ? '/mo' : ''} to the play
      </a>
      {!online && (
        <p className="mt-3 text-center text-sm text-muted-foreground">
          Online giving for the play opens soon. For now, this button starts an email to{' '}
          {SITE.email}, and we&apos;ll write back with how to give.
        </p>
      )}
      <p className="mt-3 text-center text-xs text-muted-foreground">
        501(c)(3) · tax-deductible to the extent the law allows
        {online ? ' · secure checkout via Zeffy' : ''}
      </p>
      {!online && (
        <p className="mt-3 text-center text-xs text-muted-foreground">
          Want to give to the future studio instead?{' '}
          <a
            href={SITE.zeffyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline underline-offset-4"
          >
            Fund a chair
          </a>
        </p>
      )}
    </>
  )
}
