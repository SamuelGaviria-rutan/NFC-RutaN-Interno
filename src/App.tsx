import { useEffect, useRef, useState, type ReactNode } from 'react'

const profile = {
  name: 'Mateo Ángel Palacio',
  role: 'Diseñador de experiencias de marca',
  email: 'mateo.angel@rutanmedellin.org',
  phone: '573107028679',
  phoneLabel: '+57 310 702 8679',
  website: 'https://rutanmedellin.org/',
  photo: `${import.meta.env.BASE_URL}assets/mateo-profile.jpg`,
}

const sceneVideo = `${import.meta.env.BASE_URL}assets/ruta-n-scene.mp4`
const scenePoster = `${import.meta.env.BASE_URL}assets/ruta-n-scene-poster.jpg`

function Icon({ children }: { children: ReactNode }) {
  return (
    <span className="icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        {children}
      </svg>
    </span>
  )
}

const CopyIcon = () => (
  <Icon>
    <rect x="8" y="8" width="11" height="11" rx="2" />
    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
  </Icon>
)

const PencilIcon = () => (
  <Icon>
    <path d="m4 20 4.1-.9L19 8.2a2.1 2.1 0 0 0-3-3L5.1 16.1 4 20Z" />
    <path d="m14.5 6.7 2.8 2.8" />
  </Icon>
)

const WhatsAppIcon = () => (
  <Icon>
    <path d="M4 20l1.2-4.2A8 8 0 1 1 8.3 18.9L4 20Z" />
    <path d="M9.2 8.8c.2 2.6 2.4 4.9 5 5.2l1-1.2-1.8-.9-.7.6c-.8-.3-1.5-1-1.8-1.8l.6-.7-.9-1.8-1.4.6Z" />
  </Icon>
)

const PhoneIcon = () => (
  <Icon>
    <path d="M6.5 4h3l1.2 3.6-1.8 1.3a11 11 0 0 0 5.2 5.2l1.3-1.8 3.6 1.2v3a2 2 0 0 1-2.2 2A15 15 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z" />
  </Icon>
)

type Panel = 'mail' | 'phone' | null

export default function App() {
  const [panel, setPanel] = useState<Panel>(null)
  const [toast, setToast] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Forzar reproducción inmediata (React no siempre aplica `muted` como propiedad)
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.defaultMuted = true
    const play = () => video.play().catch(() => {})
    play()
    const onVisible = () => document.visibilityState === 'visible' && play()
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('pointerdown', play, { once: true })
    window.addEventListener('touchstart', play, { once: true })
    return () => {
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('pointerdown', play)
      window.removeEventListener('touchstart', play)
    }
  }, [])

  useEffect(() => {
    if (!panel) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPanel(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [panel])

  const copyText = async (text: string, message: string) => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text)
    }
    setToast(message)
    window.setTimeout(() => setToast(null), 2200)
  }

  return (
    <main className="app-shell">
      <section className="digital-card" aria-label={`Tarjeta digital de ${profile.name}`}>
        <div className="aurora-scene">
          <video
            ref={videoRef}
            className="brand-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            controlsList="nodownload nofullscreen noremoteplayback"
            tabIndex={-1}
            poster={scenePoster}
            aria-label="Recorrido por el lobby de Ruta N"
          >
            <source src={sceneVideo} type="video/mp4" />
          </video>
        </div>

        <div className="profile-sheet">
          <img className="profile-photo" src={profile.photo} alt={`Foto de ${profile.name}`} />

          <div className="profile-copy">
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}</p>
            <p className="statement">El de eventos</p>
          </div>

          <div className="main-actions">
            <button
              className="pill-button pill-primary"
              type="button"
              onClick={() => setPanel('mail')}
              aria-haspopup="dialog"
            >
              Correo electrónico
            </button>
            <button
              className="pill-button pill-secondary"
              type="button"
              onClick={() => setPanel('phone')}
              aria-haspopup="dialog"
            >
              Teléfono
            </button>
          </div>

          <p className="more-copy">
            Si quieres conocer más, visita{' '}
            <a href={profile.website}>https://rutanmedellin.org/</a>
          </p>
        </div>
      </section>

      <div
        className={`mail-overlay ${panel ? 'mail-overlay-open' : ''}`}
        aria-hidden={!panel}
        onClick={() => setPanel(null)}
      >
        <div className="mail-stack" onClick={(event) => event.stopPropagation()}>
          <section
            className="mail-sheet"
            role="dialog"
            aria-modal="true"
            aria-label={panel === 'phone' ? 'Opciones de teléfono' : 'Opciones de correo'}
          >
            <span className="sheet-handle" />
            {panel === 'phone' ? (
              <>
                <div className="mail-heading">
                  <span>Teléfono</span>
                  <strong>{profile.phoneLabel}</strong>
                </div>
                <div className="mail-options">
                  <a className="option-dark" href={`tel:+${profile.phone}`}>
                    <PhoneIcon />
                    Llamar
                  </a>
                  <a href={`https://wa.me/${profile.phone}`} target="_blank" rel="noreferrer">
                    <WhatsAppIcon />
                    WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(profile.phoneLabel, 'Teléfono copiado')}
                  >
                    <CopyIcon />
                    Copiar número
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="mail-heading">
                  <span>Correo electrónico</span>
                  <strong>{profile.email}</strong>
                </div>
                <div className="mail-options">
                  <a href={`mailto:${profile.email}`}>
                    <PencilIcon />
                    Escribir correo
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(profile.email, 'Correo copiado')}
                  >
                    <CopyIcon />
                    Copiar correo
                  </button>
                </div>
              </>
            )}
          </section>
          <button className="close-sheet" type="button" onClick={() => setPanel(null)}>
            Cerrar
          </button>
        </div>
      </div>

      <div className={`copy-toast ${toast ? 'copy-toast-visible' : ''}`} role="status">
        <span />
        {toast}
      </div>
    </main>
  )
}
