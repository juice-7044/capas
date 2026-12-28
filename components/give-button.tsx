import { playGiveUrl } from '@/lib/site'

/** Opens the play's Zeffy campaign page. */
export function GiveButton({ amount, monthly = false }: { amount: number; monthly?: boolean }) {
  return (
    <>
      <a
        href={playGiveUrl(amount)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-green mt-5 flex w-full items-center justify-center rounded-full py-3.5 text-base font-semibold transition-transform hover:scale-[1.01]"
      >
        Give ${amount}
        {monthly ? '/mo' : ''} to the play
      </a>
      <p className="mt-3 text-center text-sm text-muted-foreground">
        This opens our Zeffy page. Click &ldquo;I want to donate&rdquo; there to finish your gift.
      </p>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        501(c)(3) · tax-deductible to the extent the law allows · secure checkout via Zeffy
      </p>
    </>
  )
}
