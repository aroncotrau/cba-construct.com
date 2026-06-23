import Logo from './Logo'

/** Sticky translucent header: brand wordmark + primary CTA. */
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-[10px]">
      <div className="wrap flex h-[68px] items-center justify-between">
        <a href="#top" className="flex items-center gap-[0.7rem]" aria-label="CBA Construct TM">
          <Logo size={38} className="flex-none" />
          <span className="font-display text-[1.05rem] font-extrabold leading-none tracking-[0.04em]">
            CBA&nbsp;CONSTRUCT
            <small className="mt-[3px] block text-[0.56rem] font-semibold tracking-[0.34em] text-gold">
              TM · CONSTRUCȚII
            </small>
          </span>
        </a>
        <a
          href="#contact"
          className="hidden rounded-md bg-rust-bright px-[1.1rem] py-[0.6rem] font-display text-[0.84rem] font-bold text-cream transition-colors hover:bg-rust min-[561px]:inline-block"
        >
          Cere o ofertă
        </a>
      </div>
    </header>
  )
}
