import Logo from './Logo'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line bg-ink py-[2.4rem]">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 text-[0.82rem] text-cream-dim">
        <div className="flex items-center gap-[0.7rem]">
          <Logo size={30} />
          <span>CBA Construct TM S.R.L. · Variaș, jud. Timiș</span>
        </div>
        <div>© {year} CBA Construct TM. Toate drepturile rezervate.</div>
      </div>
    </footer>
  )
}
