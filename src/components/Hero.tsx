const Star = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-gold">
    <path d="M12 2l3 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.9 21l1.2-6.8-5-4.9 6.9-1z" />
  </svg>
)

/** Hero: rating stars, eyebrow, headline, lead and call-to-action buttons. */
export default function Hero() {
  return (
    <section className="hero pt-[5.5rem] pb-[5rem]">
      <div className="wrap relative z-[1] max-w-[720px]">
        <div className="fade mb-[1.4rem] flex gap-1" aria-label="Calitate">
          <Star />
          <Star />
          <Star />
          <Star />
          <Star />
        </div>
        <div className="eyebrow fade">Construcții · Renovări · Finisaje — Județul Timiș</div>
        <h1 className="fade d1 mt-[0.9rem] mb-[1.1rem] text-[clamp(2.4rem,6vw,4rem)]">
          De la fundație
          <br />
          până la <span className="text-gold">ultimul finisaj.</span>
        </h1>
        <p className="lead fade d2 max-w-[560px] text-[1.12rem] text-cream-dim">
          Echipă din Variaș pentru construcții, renovări și amenajări în tot județul Timiș. Lucrăm
          curat, ne ținem de termen și stăm în spatele lucrării.
        </p>
        <div className="hero-actions fade d3 mt-8 flex flex-wrap gap-[0.8rem]">
          <a href="#contact" className="btn btn-primary">
            Cere o ofertă gratuită
          </a>
          <a href="tel:+40779276044" className="btn btn-ghost">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            +40 779 276 044
          </a>
        </div>
      </div>
    </section>
  )
}
