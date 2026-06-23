import type { ReactNode } from 'react'

type Service = {
  title: string
  text: string
  icon: ReactNode
}

const SERVICES: Service[] = [
  {
    title: 'Gresie, faianță, parchet',
    text: 'Montaj profesional de gresie, faianță și parchet, cu finisaje îngrijite.',
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
  },
  {
    title: 'Finisaje, zugrăveli, gips-carton',
    text: 'Finisaje interioare, zugrăveli și pereți / tavane din gips-carton.',
    icon: (
      <>
        <path d="M4 20h16" />
        <path d="M6 16l4-8 4 6 2-3 2 5" />
      </>
    ),
  },
  {
    title: 'Excavări cu Bobcat și miniexcavator',
    text: 'Lucrări de terasament, săpături și nivelări cu utilaje proprii.',
    icon: (
      <>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M14 7h7v7" />
      </>
    ),
  },
  {
    title: 'Izolații și termoizolații',
    text: 'Izolații termice și hidroizolații pentru fațade, terase și fundații.',
    icon: (
      <>
        <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </>
    ),
  },
  {
    title: 'Pavaje curți și terase',
    text: 'Amenajări exterioare, pavaje pentru curți, alei și terase.',
    icon: (
      <>
        <path d="M3 21h18" />
        <path d="M5 21V8l7-5 7 5v13" />
        <path d="M9 21v-6h6v6" />
      </>
    ),
  },
  {
    title: 'Uși de garaj și tâmplărie PVC',
    text: 'Montaj uși de garaj și ferestre / uși din PVC cu geam termopan.',
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="1" />
        <line x1="4" y1="9" x2="20" y2="9" />
        <line x1="12" y1="3" x2="12" y2="21" />
      </>
    ),
  },
]

/** Services grid: six offerings plus an "and more" note. */
export default function Services() {
  return (
    <section className="py-[5rem]" id="servicii">
      <div className="wrap">
        <div className="mb-10 max-w-[620px]">
          <div className="eyebrow">Ce facem</div>
          <h2 className="mt-[0.7rem] mb-[0.6rem] text-[clamp(1.8rem,4vw,2.6rem)]">
            Servicii complete de construcții
          </h2>
          <p className="text-cream-dim">
            De la structură și terasamente, până la finisajele care fac diferența — totul cu o
            singură echipă.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line min-[521px]:grid-cols-2 min-[821px]:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title} className="bg-ink px-6 py-[1.8rem] transition-colors hover:bg-card">
              <div className="mb-[1.1rem] flex h-[42px] w-[42px] items-center justify-center rounded-[9px] bg-[rgba(194,89,47,0.14)]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-[22px] w-[22px] fill-none stroke-gold"
                  strokeWidth="1.7"
                >
                  {s.icon}
                </svg>
              </div>
              <h3 className="mb-[0.4rem] text-[1.08rem]">{s.title}</h3>
              <p className="text-[0.88rem] text-cream-dim">{s.text}</p>
            </div>
          ))}
        </div>

        <p className="mt-[1.3rem] text-[0.92rem] text-cream-dim">
          Și mai mult: <strong className="text-cream">carotări</strong>, lucrări cu
          miniexcavatorul și alte servicii la cerere.
        </p>
      </div>
    </section>
  )
}
