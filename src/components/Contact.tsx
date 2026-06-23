import { useState } from 'react'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const PHONE = '+40 779 276 044'
const EMAIL = 'cba.construct.tm@gmail.com'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    company: '', // honeypot — must stay empty
  })

  const update =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }))

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.ok) {
        setStatus('sent')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setForm({ name: '', phone: '', email: '', message: '', company: '' })
    setStatus('idle')
  }

  return (
    <section className="border-t border-line bg-ink-2 py-[5rem]" id="contact">
      <div className="wrap">
        <div className="grid grid-cols-1 items-start gap-10 min-[781px]:grid-cols-[1fr_1.1fr] min-[781px]:gap-14">
          {/* ---- Info column ---- */}
          <div>
            <div className="eyebrow">Contact</div>
            <h2 className="mt-[0.7rem] mb-[1.6rem] text-[clamp(1.8rem,4vw,2.4rem)]">
              Hai să discutăm lucrarea ta
            </h2>

            <InfoItem
              label="Telefon"
              value={PHONE}
              href="tel:+40779276044"
              icon={
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              }
            />
            <InfoItem
              label="E-mail"
              value={EMAIL}
              href={`mailto:${EMAIL}`}
              icon={
                <>
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </>
              }
            />
            <InfoItem
              label="Adresă"
              value="Variaș, nr. 625, jud. Timiș"
              icon={
                <>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </>
              }
            />

            <div className="mt-[1.8rem] border-t border-line pt-[1.6rem]">
              <div className="font-display text-[1.1rem] font-bold">Cristian Boricean</div>
              <div className="text-[0.85rem] text-cream-dim">
                Coordonator lucrări · CBA Construct TM S.R.L.
              </div>
            </div>
          </div>

          {/* ---- Form column ---- */}
          <div>
            {status === 'sent' ? (
              <div className="rounded-xl border border-line-strong bg-ink p-[1.8rem]">
                <h3 className="mb-[0.5rem] text-[1.2rem]">Mesaj trimis.</h3>
                <p className="mb-[1.4rem] text-cream-dim">Revenim cât de curând.</p>
                <button type="button" onClick={reset} className="btn btn-ghost">
                  Trimite alt mesaj
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
                <div className="grid grid-cols-1 gap-4 min-[481px]:grid-cols-2">
                  <div>
                    <label htmlFor="nume" className="field-label">
                      Nume
                    </label>
                    <input
                      id="nume"
                      name="nume"
                      type="text"
                      className="field"
                      placeholder="Numele tău"
                      value={form.name}
                      onChange={update('name')}
                      required
                      maxLength={120}
                    />
                  </div>
                  <div>
                    <label htmlFor="tel" className="field-label">
                      Telefon
                    </label>
                    <input
                      id="tel"
                      name="telefon"
                      type="tel"
                      className="field"
                      placeholder="07xx xxx xxx"
                      value={form.phone}
                      onChange={update('phone')}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="field-label">
                    E-mail (opțional)
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="field"
                    placeholder="email@exemplu.ro"
                    value={form.email}
                    onChange={update('email')}
                    maxLength={200}
                  />
                </div>

                <div>
                  <label htmlFor="msg" className="field-label">
                    Detalii lucrare
                  </label>
                  <textarea
                    id="msg"
                    name="mesaj"
                    className="field"
                    placeholder="Spune-ne pe scurt ce ai de făcut și unde."
                    value={form.message}
                    onChange={update('message')}
                    required
                    maxLength={5000}
                  />
                </div>

                {/* Honeypot: hidden from users, tempting to bots. Leave empty. */}
                <div className="honeypot" aria-hidden="true">
                  <label htmlFor="company">Companie (a nu se completa)</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.company}
                    onChange={update('company')}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary justify-center"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Se trimite…' : 'Trimite solicitarea'}
                </button>

                {status === 'error' && (
                  <p className="text-[0.85rem] text-rust-bright" role="alert">
                    Ceva n-a mers. Sună-ne la {PHONE} sau scrie la {EMAIL}.
                  </p>
                )}

                <p className="mt-[0.2rem] text-[0.78rem] text-cream-dim">
                  Răspundem de obicei în aceeași zi. Datele tale sunt folosite doar pentru a-ți
                  răspunde.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

type InfoItemProps = {
  label: string
  value: string
  href?: string
  icon: React.ReactNode
}

function InfoItem({ label, value, href, icon }: InfoItemProps) {
  return (
    <div className="mb-[1.4rem] flex items-start gap-[0.9rem]">
      <svg
        viewBox="0 0 24 24"
        className="mt-[3px] h-5 w-5 flex-none fill-none stroke-gold"
        strokeWidth="1.8"
      >
        {icon}
      </svg>
      <div>
        <div className="text-[0.74rem] uppercase tracking-[0.12em] text-cream-dim">{label}</div>
        {href ? (
          <a href={href} className="text-[1.02rem] font-medium hover:text-gold">
            {value}
          </a>
        ) : (
          <div className="text-[1.02rem] font-medium">{value}</div>
        )}
      </div>
    </div>
  )
}
