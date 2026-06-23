const PILLARS = [
  {
    num: '01',
    title: 'Execuție rapidă',
    text: 'Începem la timp și respectăm termenele stabilite, fără tergiversări.',
  },
  {
    num: '02',
    title: 'Prețuri corecte',
    text: 'Ofertă clară, transparentă, fără costuri ascunse pe parcurs.',
  },
  {
    num: '03',
    title: 'Garanție',
    text: 'Garanție pentru lucrările executate și manoperă de încredere.',
  },
]

/** Three trust pillars, drawn from the company tagline. */
export default function Pillars() {
  return (
    <section className="border-y border-line bg-ink-2">
      <div className="wrap">
        <div className="grid grid-cols-1 min-[681px]:grid-cols-3">
          {PILLARS.map((p, i) => (
            <div
              key={p.num}
              className={
                'px-6 py-[2.2rem] text-left' +
                (i === 0
                  ? ''
                  : ' border-line border-t min-[681px]:border-t-0 min-[681px]:border-l')
              }
            >
              <div className="font-display text-[0.8rem] font-bold tracking-[0.1em] text-gold">
                {p.num}
              </div>
              <h3 className="mt-2 mb-[0.35rem] text-[1.25rem]">{p.title}</h3>
              <p className="text-[0.92rem] text-cream-dim">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
