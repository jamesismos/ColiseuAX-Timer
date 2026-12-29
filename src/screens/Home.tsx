import { useEffect, useRef } from 'react'
import { Brand } from '../components/ui'
import { TEMPLATES, TYPE_LABEL, buildPhases, formatTime, totalSeconds } from '../lib/engine'
import { useInstall } from '../lib/install'
import { go } from '../lib/nav'
import { useSettings, useTimers } from '../lib/storage'

const MENU = [
  { to: '/timers', icon: '⏱', title: 'Timers' },
  { to: '/scoreboard', icon: '🥋', title: 'Placar' },
  { to: '/playlists', icon: '☰', title: 'Playlists' },
  { to: '/settings', icon: '⚙', title: 'Personalizar' },
]

export default function Home() {
  const [s] = useSettings()
  const { list } = useTimers()
  const hero = useRef<HTMLButtonElement>(null)
  useEffect(() => hero.current?.focus(), [])

  const { canPrompt, installed, prompt } = useInstall()
  const onInstall = () => (canPrompt ? void prompt() : go('/install'))

  const last = [...list, ...TEMPLATES].find((t) => t.id === s.lastTimerId) ?? TEMPLATES[0]
  const total = totalSeconds(buildPhases(last))

  return (
    <main className="shell">
      <aside className="rail">
        <Brand />
        <nav className="rail-nav" aria-label="Menu">
          {MENU.map((m) => (
            <button key={m.to} className="rail-item" onClick={() => go(m.to)}>
              <span aria-hidden>{m.icon}</span>
              {m.title}
            </button>
          ))}
        </nav>
        {!installed && (
          <button className="rail-install" onClick={onInstall}>
            ⬇ Instalar
          </button>
        )}
        <footer className="rail-foot">
          <a href="https://www.instagram.com/coliseuax/" target="_blank" rel="noreferrer">
            @coliseuax
          </a>
          <a href="https://www.instagram.com/teamalexandrexuxa/" target="_blank" rel="noreferrer">
            @teamalexandrexuxa
          </a>
        </footer>
      </aside>

      <section className="hero">
        <span className="hero-kicker">Pronto para treinar</span>
        <h1 className="hero-title">{last.name}</h1>
        <p className="muted">
          {TYPE_LABEL[last.type]}
          {last.type === 'countup' ? '' : ` · ${formatTime(total)}`}
        </p>
        <div className="actions">
          <button ref={hero} className="btn primary big" onClick={() => go('/tv')}>
            ▶ Abrir em tela de TV
          </button>
          <button className="btn big" onClick={() => go('/timers')}>
            Escolher outro
          </button>
        </div>
      </section>

      <div className="credit">
        <a href="https://www.instagram.com/jamesoliveiramg/" target="_blank" rel="noreferrer" tabIndex={-1} aria-label="Criado por @jamesoliveiramg no Instagram">
          <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
          </svg>
          by @jamesoliveiramg
        </a>
        <a href="https://jamesoliveira.vercel.app/apps" target="_blank" rel="noreferrer" tabIndex={-1}>
          Mais apps <svg className="james" viewBox="0 0 262 100" width="47" height="18" role="img" aria-label="james"><circle cx="24" cy="12" r="11" fill="#f0562b"/><path d="M24 32v42a16 16 0 0 1-20 15M66 36a18 18 0 1 0 0 36 18 18 0 1 0 0-36M84 32v44M104 76V32M104 52a13 13 0 0 1 26 0v24M130 52a13 13 0 0 1 26 0v24M173 55h36a18 18 0 1 0-5 12M252 41q-7-6-15-5c-14 2-13 14 1 17s14 16-1 17q-9 1-16-6" fill="none" stroke="currentColor" strokeWidth="15"/></svg>
        </a>
      </div>
    </main>
  )
}
