import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import { getFeaturedFilms } from '../data/films'
import { screenings } from '../data/screenings'
import type { Film, Screening } from '../types'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://meridianfilm.de/#org',
      name: 'Meridian Film Collective',
      alternateName: 'Meridian',
      description:
        'A Berlin-based collective dedicated to restoring and screening overlooked cinema from Central and Eastern Europe.',
      url: 'https://meridianfilm.de',
      foundingDate: '2009',
      location: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Veteranenstrasse 21',
          addressLocality: 'Berlin',
          postalCode: '10119',
          addressCountry: 'DE',
        },
      },
      sameAs: [
        'https://twitter.com/meridianfilm',
        'https://letterboxd.com/meridianfilm',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://meridianfilm.de/#website',
      url: 'https://meridianfilm.de',
      name: 'Meridian Film Collective',
      publisher: { '@id': 'https://meridianfilm.de/#org' },
    },
  ],
}

interface HomeProps {
  featuredFilms: Film[]
  nextScreenings: Screening[]
}

export default function Home({ featuredFilms, nextScreenings }: HomeProps) {
  return (
    <Layout>
      <Head>
        <title>Meridian Film Collective — Restoring Eastern European Cinema</title>
        <meta
          name="description"
          content="Meridian Film Collective restores, archives, and screens overlooked cinema from Central and Eastern Europe. Screenings in Berlin, London, Vienna, and New York."
        />
        <meta property="og:title" content="Meridian Film Collective" />
        <meta
          property="og:url"
          content="https://meridianfilm.de"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      {/* ─── Hero ─── */}
      <section
        style={{
          minHeight: 'calc(100dvh - 60px)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Left — typographic display */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '6rem 3rem 6rem 2.5rem',
            borderRight: '1px solid var(--color-border)',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Year tag */}
          <div
            className="eyebrow"
            style={{ marginBottom: '3rem', color: 'var(--color-accent)' }}
          >
            Est. 2009 Berlin
          </div>

          {/* Main display title */}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(5.5rem, 11vw, 10.5rem)',
              fontWeight: 400,
              lineHeight: 0.88,
              textTransform: 'uppercase',
              letterSpacing: '-0.01em',
              color: 'var(--color-text)',
              marginBottom: '0.1em',
            }}
          >
            Meridian
          </h1>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.75rem, 3.5vw, 3.25rem)',
              fontWeight: 400,
              lineHeight: 1,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              color: 'var(--color-text-muted)',
              marginBottom: '3rem',
            }}
          >
            Film Collective
          </h2>

          {/* Amber rule */}
          <div
            style={{
              width: '48px',
              height: '2px',
              backgroundColor: 'var(--color-accent)',
              marginBottom: '2rem',
            }}
          />

          <p
            style={{
              fontSize: '1.0625rem',
              lineHeight: 1.65,
              color: 'var(--color-text-muted)',
              maxWidth: '38ch',
              marginBottom: '3rem',
              fontWeight: 300,
            }}
          >
            Cinema from the margins of European history.
            We restore what was shelved, screen what was suppressed,
            and keep the conversation open.
          </p>

          <Link
            href="/films"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.875rem 1.75rem',
              border: '1px solid var(--color-text)',
              color: 'var(--color-text)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.8125rem',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              transition: 'background-color 200ms ease, color 200ms ease',
              alignSelf: 'flex-start',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.backgroundColor = 'var(--color-text)'
              el.style.color = 'var(--color-bg)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.backgroundColor = 'transparent'
              el.style.color = 'var(--color-text)'
            }}
          >
            Enter the Archive
            <span aria-hidden="true" style={{ fontSize: '0.75rem', opacity: 0.6 }}>
              {String.fromCharCode(8594)}
            </span>
          </Link>
        </div>

        {/* Right — atmospheric film still placeholder */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Gradient field that evokes a dimly lit film frame */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(135deg, oklch(16% 0.04 50) 0%, oklch(10% 0.02 270) 40%, oklch(8% 0.012 270) 100%)',
            }}
          />
          {/* Horizontal scan lines — film gate reference */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent 0px, transparent 3px, oklch(8% 0.012 270 / 0.18) 3px, oklch(8% 0.012 270 / 0.18) 4px)',
              pointerEvents: 'none',
            }}
          />
          {/* Corner framing marks — camera finder references */}
          {[
            { top: '2rem', left: '2rem', borderTop: '1px solid var(--color-accent)', borderLeft: '1px solid var(--color-accent)' },
            { top: '2rem', right: '2rem', borderTop: '1px solid var(--color-accent)', borderRight: '1px solid var(--color-accent)' },
            { bottom: '2rem', left: '2rem', borderBottom: '1px solid var(--color-accent)', borderLeft: '1px solid var(--color-accent)' },
            { bottom: '2rem', right: '2rem', borderBottom: '1px solid var(--color-accent)', borderRight: '1px solid var(--color-accent)' },
          ].map((style, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: '24px',
                height: '24px',
                ...style,
              }}
            />
          ))}
          {/* Central film citation */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                color: 'oklch(88% 0.006 270 / 0.12)',
                textTransform: 'uppercase',
                letterSpacing: '0.02em',
                textAlign: 'center',
                lineHeight: 1,
                userSelect: 'none',
              }}
            >
              The Salt
              <br />
              Road
            </div>
            <div
              style={{
                marginTop: '1.5rem',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                color: 'oklch(73% 0.16 55 / 0.5)',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
              }}
            >
              Popescu-Gopo, 1974 — Romania
            </div>
          </div>
        </div>
      </section>

      {/* ─── Featured films ─── */}
      <section style={{ padding: '8rem 2.5rem' }}>
        <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              marginBottom: '3.5rem',
            }}
          >
            <div>
              <div className="eyebrow" style={{ marginBottom: '1rem' }}>
                Recent restorations
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)',
                  fontWeight: 400,
                  textTransform: 'uppercase',
                  lineHeight: 0.95,
                  letterSpacing: '-0.01em',
                  color: 'var(--color-text)',
                }}
              >
                Selected from
                <br />
                the archive
              </h2>
            </div>
            <Link
              href="/films"
              style={{
                fontSize: '0.8125rem',
                fontWeight: 500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-text-muted)',
                transition: 'color 180ms ease',
                alignSelf: 'flex-end',
                paddingBottom: '0.25rem',
                borderBottom: '1px solid var(--color-border)',
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color =
                  'var(--color-text)')
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color =
                  'var(--color-text-muted)')
              }
            >
              Full catalogue
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.5px',
              backgroundColor: 'var(--color-border)',
            }}
          >
            {featuredFilms.map((film) => (
              <FilmCard key={film.slug} film={film} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Screenings strip ─── */}
      <section
        style={{
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
          padding: '6rem 2.5rem',
          backgroundColor: 'var(--color-surface)',
        }}
      >
        <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 2fr',
              gap: '5rem',
              alignItems: 'start',
            }}
          >
            <div>
              <div className="eyebrow" style={{ marginBottom: '1rem' }}>
                Upcoming
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                  fontWeight: 400,
                  textTransform: 'uppercase',
                  lineHeight: 1,
                  marginBottom: '2rem',
                  color: 'var(--color-text)',
                }}
              >
                Screenings
              </h2>
              <p
                style={{
                  fontSize: '0.9375rem',
                  lineHeight: 1.7,
                  color: 'var(--color-text-muted)',
                  maxWidth: '30ch',
                  marginBottom: '2rem',
                  fontWeight: 300,
                }}
              >
                Monthly events across Berlin, London, Vienna, New York, and Paris.
                Each screening is followed by a discussion with a historian, critic,
                or surviving collaborator.
              </p>
              <Link
                href="/screenings"
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-accent)',
                  transition: 'opacity 180ms ease',
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.7')
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')
                }
              >
                All screenings {String.fromCharCode(8594)}
              </Link>
            </div>

            {/* Screening list */}
            <ul style={{ listStyle: 'none' }}>
              {nextScreenings.slice(0, 4).map((s, i) => (
                <li
                  key={s.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '80px 1fr auto',
                    gap: '2rem',
                    alignItems: 'center',
                    padding: '1.5rem 0',
                    borderTop: i === 0 ? 'none' : '1px solid var(--color-border)',
                  }}
                >
                  {/* Date column */}
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.5rem',
                        color: 'var(--color-text)',
                        lineHeight: 1,
                      }}
                    >
                      {new Date(s.date).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                      })}
                    </div>
                  </div>
                  {/* Film + venue */}
                  <div>
                    <div
                      style={{
                        fontSize: '1rem',
                        fontWeight: 500,
                        color: 'var(--color-text)',
                        marginBottom: '0.25rem',
                      }}
                    >
                      {s.filmTitle}
                    </div>
                    <div
                      style={{
                        fontSize: '0.8125rem',
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      {s.venue}, {s.city}
                    </div>
                  </div>
                  {/* Status */}
                  <div>
                    {s.soldOut ? (
                      <span
                        style={{
                          fontSize: '0.6875rem',
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: 'var(--color-text-subtle)',
                          border: '1px solid var(--color-border)',
                          padding: '0.25rem 0.6rem',
                        }}
                      >
                        Sold out
                      </span>
                    ) : (
                      <span
                        style={{
                          fontSize: '0.6875rem',
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: 'var(--color-accent)',
                        }}
                      >
                        Available
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── Manifesto excerpt ─── */}
      <section style={{ padding: '10rem 2.5rem' }}>
        <div
          style={{
            maxWidth: '1360px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '6rem',
            alignItems: 'start',
          }}
        >
          <div>
            <div className="eyebrow">Our position</div>
          </div>
          <div>
            <blockquote
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.5vw, 3.25rem)',
                fontWeight: 400,
                textTransform: 'uppercase',
                lineHeight: 1.05,
                color: 'var(--color-text)',
                marginBottom: '2.5rem',
                letterSpacing: '-0.005em',
              }}
            >
              The archive is not a cemetery.
              <br />
              It is a place films
              <br />
              wait to be heard.
            </blockquote>
            <p
              style={{
                fontSize: '1rem',
                lineHeight: 1.75,
                color: 'var(--color-text-muted)',
                maxWidth: '55ch',
                marginBottom: '2rem',
                fontWeight: 300,
              }}
            >
              Central and Eastern European cinema produced some of the twentieth century's
              most formally radical work under conditions of censorship, resource scarcity,
              and political surveillance. That those conditions produced great art is not
              coincidence. We do not restore these films out of nostalgia. We restore
              them because they have things to say that have not yet been heard.
            </p>
            <Link
              href="/manifesto"
              style={{
                fontSize: '0.8125rem',
                fontWeight: 500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-text-muted)',
                borderBottom: '1px solid var(--color-border)',
                paddingBottom: '0.25rem',
                transition: 'color 180ms ease, border-color 180ms ease',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.color = 'var(--color-text)'
                el.style.borderColor = 'var(--color-text-muted)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.color = 'var(--color-text-muted)'
                el.style.borderColor = 'var(--color-border)'
              }}
            >
              Read the manifesto
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}

function FilmCard({ film }: { film: Film }) {
  return (
    <Link
      href={`/films/${film.slug}`}
      style={{ display: 'block', textDecoration: 'none' }}
    >
      <article
        style={{
          backgroundColor: 'var(--color-bg)',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
        className="group"
      >
        {/* Poster */}
        <div
          className={film.posterClass}
          style={{
            height: '380px',
            position: 'relative',
          }}
        >
          {/* Film text over gradient */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '1.5rem',
              background:
                'linear-gradient(to top, oklch(8% 0.012 270 / 0.85) 0%, transparent 50%)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)',
                fontWeight: 400,
                textTransform: 'uppercase',
                color: 'var(--color-text)',
                lineHeight: 0.95,
                marginBottom: '0.5rem',
              }}
            >
              {film.title}
            </div>
            <div
              style={{
                fontSize: '0.75rem',
                color: 'var(--color-text-muted)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                fontWeight: 500,
              }}
            >
              {film.director}, {film.year}
            </div>
          </div>

          {/* Country badge */}
          <div
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              fontSize: '0.625rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-accent)',
              backgroundColor: 'oklch(8% 0.012 270 / 0.7)',
              padding: '0.3rem 0.6rem',
              backdropFilter: 'blur(4px)',
            }}
          >
            {film.country}
          </div>
        </div>

        {/* Card meta */}
        <div
          style={{
            padding: '1.25rem 1.5rem',
            borderTop: '1px solid var(--color-border)',
          }}
        >
          <p
            style={{
              fontSize: '0.875rem',
              lineHeight: 1.6,
              color: 'var(--color-text-muted)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              fontWeight: 300,
            }}
          >
            {film.synopsis}
          </p>
          <div
            style={{
              display: 'flex',
              gap: '1rem',
              marginTop: '1rem',
            }}
          >
            {film.genre.slice(0, 2).map((g) => (
              <span
                key={g}
                style={{
                  fontSize: '0.625rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-text-subtle)',
                  border: '1px solid var(--color-border)',
                  padding: '0.2rem 0.5rem',
                }}
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  )
}

export async function getStaticProps() {
  return {
    props: {
      featuredFilms: getFeaturedFilms(),
      nextScreenings: screenings,
    },
  }
}
