import Link from 'next/link'

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-bg)',
      }}
    >
      <div
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          padding: '4rem 2rem 3rem',
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr',
          gap: '4rem',
        }}
      >
        {/* Left: identity */}
        <div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              letterSpacing: '0.05em',
              color: 'var(--color-text)',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            Meridian
          </div>
          <p
            style={{
              fontSize: '0.875rem',
              lineHeight: 1.7,
              color: 'var(--color-text-muted)',
              maxWidth: '28ch',
            }}
          >
            A collective dedicated to restoring and screening overlooked cinema
            from Central and Eastern Europe. Founded Berlin, 2009.
          </p>
        </div>

        {/* Middle: navigation */}
        <div>
          <div
            style={{
              fontSize: '0.625rem',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--color-text-subtle)',
              marginBottom: '1.25rem',
            }}
          >
            Archive
          </div>
          <nav>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              {[
                { href: '/films', label: 'Films' },
                { href: '/screenings', label: 'Screenings' },
                { href: '/collective', label: 'Collective' },
                { href: '/manifesto', label: 'Manifesto' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    style={{
                      fontSize: '0.875rem',
                      color: 'var(--color-text-muted)',
                      transition: 'color 180ms ease',
                    }}
                    onMouseEnter={(e) => {
                      ;(e.currentTarget as HTMLAnchorElement).style.color =
                        'var(--color-text)'
                    }}
                    onMouseLeave={(e) => {
                      ;(e.currentTarget as HTMLAnchorElement).style.color =
                        'var(--color-text-muted)'
                    }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Right: contact */}
        <div>
          <div
            style={{
              fontSize: '0.625rem',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--color-text-subtle)',
              marginBottom: '1.25rem',
            }}
          >
            Contact
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            <li>
              <a
                href="mailto:archive@meridianfilm.de"
                style={{
                  fontSize: '0.875rem',
                  color: 'var(--color-text-muted)',
                  transition: 'color 180ms ease',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLAnchorElement).style.color =
                    'var(--color-accent)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLAnchorElement).style.color =
                    'var(--color-text-muted)'
                }}
              >
                archive@meridianfilm.de
              </a>
            </li>
            <li style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
              Veteranenstrasse 21<br />
              10119 Berlin, Germany
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom strip */}
      <div
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          padding: '1.5rem 2rem',
          borderTop: '1px solid var(--color-border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-subtle)' }}>
          Meridian Film Collective e.V.
        </span>
        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-subtle)' }}>
          Est. 2009
        </span>
      </div>
    </footer>
  )
}
