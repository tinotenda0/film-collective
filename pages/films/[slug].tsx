/**
 * Individual film page — uses client-side rendering via useRouter.
 *
 * NOTE: This is a dynamic route ([slug]) with no getStaticPaths and no
 * getStaticProps. Film pages are therefore not pre-rendered at build time.
 * Each page is rendered on the client after JS loads, which means:
 *   - Search engines may not index the content reliably
 *   - No per-film Open Graph metadata is served to crawlers
 *   - Slow initial paint for users on poor connections
 *
 * Orino should flag: dynamic route /films/[slug] is missing getStaticPaths.
 * Adding getStaticPaths + getStaticProps would pre-render all film pages
 * at build time and resolve all three issues above.
 */

import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import { films, getFilmBySlug } from '../../data/films'
import type { Film } from '../../types'

interface FilmDetailProps {}

// No getStaticProps, no getStaticPaths — intentionally missing

export default function FilmDetail(_props: FilmDetailProps) {
  const router = useRouter()
  const slug = router.query.slug as string | undefined
  const film: Film | undefined = slug ? getFilmBySlug(slug) : undefined

  if (!slug || (slug && !film)) {
    return (
      <Layout>
        <Head>
          <title>Film not found — Meridian Film Collective</title>
        </Head>
        <div
          style={{
            minHeight: 'calc(100dvh - 60px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2rem',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(4rem, 8vw, 7rem)',
              color: 'var(--color-text-subtle)',
              textTransform: 'uppercase',
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}
          >
            Not found
          </div>
          <Link
            href="/films"
            style={{
              fontSize: '0.8125rem',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-text-muted)',
              borderBottom: '1px solid var(--color-border)',
              paddingBottom: '0.25rem',
            }}
          >
            Back to archive
          </Link>
        </div>
      </Layout>
    )
  }

  const resolvedFilm = film as Film

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Movie',
    name: resolvedFilm.title,
    director: {
      '@type': 'Person',
      name: resolvedFilm.director,
    },
    dateCreated: String(resolvedFilm.year),
    countryOfOrigin: {
      '@type': 'Country',
      name: resolvedFilm.country,
    },
    duration: resolvedFilm.runtime,
    inLanguage: resolvedFilm.language,
    description: resolvedFilm.synopsis,
    genre: resolvedFilm.genre,
    url: `https://meridianfilm.de/films/${resolvedFilm.slug}`,
  }

  return (
    <Layout>
      <Head>
        <title>{resolvedFilm.title} ({resolvedFilm.year}) — Meridian Film Collective</title>
        <meta
          name="description"
          content={`${resolvedFilm.title} (${resolvedFilm.year}), directed by ${resolvedFilm.director}. ${resolvedFilm.synopsis.slice(0, 150)}...`}
        />
        <meta
          property="og:title"
          content={`${resolvedFilm.title} (${resolvedFilm.year}) — Meridian Film Collective`}
        />
        <meta property="og:description" content={resolvedFilm.synopsis} />
        <meta
          property="og:url"
          content={`https://meridianfilm.de/films/${resolvedFilm.slug}`}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      {/* ─── Film hero ─── */}
      <div
        className={resolvedFilm.posterClass}
        style={{
          minHeight: '420px',
          position: 'relative',
          display: 'flex',
          alignItems: 'flex-end',
        }}
      >
        {/* Scan lines */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent 0px, transparent 3px, oklch(8% 0.012 270 / 0.12) 3px, oklch(8% 0.012 270 / 0.12) 4px)',
            pointerEvents: 'none',
          }}
        />
        {/* Bottom gradient fade */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '60%',
            background: 'linear-gradient(to top, var(--color-bg) 0%, transparent 100%)',
          }}
        />
        {/* Film title */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            maxWidth: '1360px',
            margin: '0 auto',
            padding: '3rem 2.5rem',
            width: '100%',
          }}
        >
          <Link
            href="/films"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.75rem',
              fontWeight: 500,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--color-text-muted)',
              marginBottom: '1.5rem',
              transition: 'color 180ms ease',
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
            {String.fromCharCode(8592)} Archive
          </Link>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.5rem, 7vw, 6.5rem)',
              fontWeight: 400,
              textTransform: 'uppercase',
              lineHeight: 0.9,
              letterSpacing: '-0.01em',
              color: 'var(--color-text)',
              marginBottom: '0.5rem',
            }}
          >
            {resolvedFilm.title}
          </h1>
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              color: 'var(--color-text-muted)',
              fontWeight: 400,
              letterSpacing: '0.02em',
            }}
          >
            {resolvedFilm.director} / {resolvedFilm.country}, {resolvedFilm.year}
          </div>
        </div>
      </div>

      {/* ─── Film body ─── */}
      <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '5rem 2.5rem 8rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '6rem',
            alignItems: 'start',
          }}
        >
          {/* Left — meta table */}
          <div>
            <dl style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { label: 'Director', value: resolvedFilm.director },
                { label: 'Country', value: resolvedFilm.country },
                { label: 'Year', value: String(resolvedFilm.year) },
                { label: 'Runtime', value: resolvedFilm.runtime },
                { label: 'Language', value: resolvedFilm.language },
                { label: 'Genre', value: resolvedFilm.genre.join(', ') },
              ].map(({ label, value }) => (
                <div key={label}>
                  <dt
                    style={{
                      fontSize: '0.6875rem',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--color-text-subtle)',
                      marginBottom: '0.25rem',
                    }}
                  >
                    {label}
                  </dt>
                  <dd
                    style={{
                      fontSize: '0.9375rem',
                      color: 'var(--color-text)',
                      fontWeight: 400,
                    }}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            {resolvedFilm.restorationNote && (
              <div
                style={{
                  marginTop: '3rem',
                  padding: '1.25rem',
                  border: '1px solid oklch(73% 0.16 55 / 0.2)',
                  backgroundColor: 'oklch(73% 0.16 55 / 0.04)',
                }}
              >
                <div
                  className="eyebrow"
                  style={{ marginBottom: '0.75rem', color: 'var(--color-accent)' }}
                >
                  Restoration
                </div>
                <p
                  style={{
                    fontSize: '0.875rem',
                    lineHeight: 1.7,
                    color: 'var(--color-text-muted)',
                    fontWeight: 300,
                  }}
                >
                  {resolvedFilm.restorationNote}
                </p>
              </div>
            )}
          </div>

          {/* Right — synopsis + related */}
          <div>
            <div className="eyebrow" style={{ marginBottom: '1.5rem' }}>
              Synopsis
            </div>
            <p
              style={{
                fontSize: '1.125rem',
                lineHeight: 1.8,
                color: 'var(--color-text)',
                fontWeight: 300,
                maxWidth: '62ch',
                marginBottom: '4rem',
              }}
            >
              {resolvedFilm.synopsis}
            </p>

            {/* Related films */}
            <div className="eyebrow" style={{ marginBottom: '1.5rem' }}>
              Also in the archive
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1px',
                backgroundColor: 'var(--color-border)',
              }}
            >
              {films
                .filter((f) => f.slug !== resolvedFilm.slug)
                .slice(0, 2)
                .map((related) => (
                  <Link
                    key={related.slug}
                    href={`/films/${related.slug}`}
                    style={{ textDecoration: 'none' }}
                  >
                    <div
                      className={related.posterClass}
                      style={{
                        height: '140px',
                        position: 'relative',
                        cursor: 'pointer',
                        transition: 'opacity 200ms ease',
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLElement).style.opacity = '0.8')
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLElement).style.opacity = '1')
                      }
                    >
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'flex-end',
                          padding: '1rem',
                          background:
                            'linear-gradient(to top, oklch(8% 0.012 270 / 0.8) 0%, transparent 60%)',
                        }}
                      >
                        <div
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.25rem',
                            textTransform: 'uppercase',
                            color: 'var(--color-text)',
                            lineHeight: 1,
                          }}
                        >
                          {related.title}
                        </div>
                        <div
                          style={{
                            fontSize: '0.6875rem',
                            color: 'var(--color-text-muted)',
                            marginTop: '0.25rem',
                          }}
                        >
                          {related.director}, {related.year}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

// No data fetching exports — film pages rely on client-side rendering.
// getStaticPaths + getStaticProps should be added to fix this.
