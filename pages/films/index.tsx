import Head from 'next/head'
import Link from 'next/link'
import Layout from '../../components/Layout'
import { films } from '../../data/films'
import type { Film } from '../../types'

interface FilmsPageProps {
  allFilms: Film[]
}

export default function FilmsPage({ allFilms }: FilmsPageProps) {
  return (
    <Layout>
      <Head>
        <title>Film Archive — Meridian Film Collective</title>
        <meta
          name="description"
          content="The Meridian archive: 4K and 2K restorations of overlooked cinema from Romania, Poland, Czechoslovakia, Hungary, Yugoslavia, and Germany."
        />
        <meta property="og:title" content="Film Archive — Meridian Film Collective" />
        <meta
          property="og:description"
          content="6 restored titles and counting. Central and Eastern European cinema from 1969 to 2018."
        />
        <meta property="og:url" content="https://meridianfilm.de/films" />
      </Head>

      {/* ─── Page header ─── */}
      <div
        style={{
          borderBottom: '1px solid var(--color-border)',
          padding: '5rem 2.5rem 4rem',
        }}
      >
        <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
          <div className="eyebrow" style={{ marginBottom: '1.25rem' }}>
            The archive
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '4rem',
              alignItems: 'end',
            }}
          >
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                fontWeight: 400,
                textTransform: 'uppercase',
                lineHeight: 0.9,
                letterSpacing: '-0.01em',
                color: 'var(--color-text)',
              }}
            >
              Films
            </h1>
            <p
              style={{
                fontSize: '1rem',
                lineHeight: 1.75,
                color: 'var(--color-text-muted)',
                fontWeight: 300,
                maxWidth: '50ch',
              }}
            >
              Our restorations span six decades of Central and Eastern European
              filmmaking. Each film has been selected for its formal rigour, its
              historical significance, or both. We work directly with national
              archives and surviving collaborators wherever possible.
            </p>
          </div>
        </div>
      </div>

      {/* ─── Stats row ─── */}
      <div
        style={{
          borderBottom: '1px solid var(--color-border)',
          backgroundColor: 'var(--color-surface)',
        }}
      >
        <div
          style={{
            maxWidth: '1360px',
            margin: '0 auto',
            padding: '2rem 2.5rem',
            display: 'flex',
            gap: '0',
          }}
        >
          {[
            { value: '6', label: 'Restored titles' },
            { value: '5', label: 'Countries' },
            { value: '1969', label: 'Earliest film' },
            { value: '2018', label: 'Latest film' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              style={{
                flex: 1,
                padding: '0 2rem',
                borderLeft: i === 0 ? 'none' : '1px solid var(--color-border)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.25rem',
                  fontWeight: 400,
                  color: 'var(--color-text)',
                  lineHeight: 1,
                  marginBottom: '0.375rem',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-text-muted)',
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Film list ─── */}
      <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '0 2.5rem 8rem' }}>
        {allFilms.map((film, i) => (
          <FilmRow key={film.slug} film={film} index={i} />
        ))}
      </div>
    </Layout>
  )
}

function FilmRow({ film, index }: { film: Film; index: number }) {
  return (
    <Link
      href={`/films/${film.slug}`}
      style={{ display: 'block', textDecoration: 'none' }}
    >
      <article
        style={{
          display: 'grid',
          gridTemplateColumns: '56px 200px 1fr auto',
          gap: '2.5rem',
          alignItems: 'start',
          padding: '2.5rem 0',
          borderBottom: '1px solid var(--color-border)',
          cursor: 'pointer',
          transition: 'background-color 200ms ease',
        }}
        onMouseEnter={(e) => {
          ;(e.currentTarget as HTMLElement).style.backgroundColor =
            'var(--color-surface)'
        }}
        onMouseLeave={(e) => {
          ;(e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'
        }}
      >
        {/* Index number */}
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.125rem',
            color: 'var(--color-text-subtle)',
            paddingTop: '0.15rem',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </div>

        {/* Poster thumbnail */}
        <div
          className={film.posterClass}
          style={{
            height: '120px',
            position: 'relative',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              position: 'absolute',
              bottom: '0.5rem',
              left: '0.625rem',
              fontSize: '0.625rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-accent)',
            }}
          >
            {film.year}
          </div>
        </div>

        {/* Film details */}
        <div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
              fontWeight: 400,
              textTransform: 'uppercase',
              lineHeight: 1,
              color: 'var(--color-text)',
              marginBottom: '0.5rem',
              letterSpacing: '-0.005em',
            }}
          >
            {film.title}
          </h2>
          <div
            style={{
              fontSize: '0.8125rem',
              color: 'var(--color-text-muted)',
              marginBottom: '1rem',
              fontWeight: 500,
            }}
          >
            {film.director} / {film.country}, {film.year} / {film.runtime}
          </div>
          <p
            style={{
              fontSize: '0.9375rem',
              lineHeight: 1.65,
              color: 'var(--color-text-muted)',
              fontWeight: 300,
              maxWidth: '60ch',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {film.synopsis}
          </p>
        </div>

        {/* Right meta */}
        <div style={{ textAlign: 'right' }}>
          {film.restorationNote && (
            <div
              style={{
                display: 'inline-block',
                fontSize: '0.625rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                border: '1px solid oklch(73% 0.16 55 / 0.3)',
                padding: '0.25rem 0.6rem',
                marginBottom: '0.75rem',
              }}
            >
              Restored
            </div>
          )}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.375rem',
              alignItems: 'flex-end',
            }}
          >
            {film.genre.map((g) => (
              <span
                key={g}
                style={{
                  fontSize: '0.625rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-text-subtle)',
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
      allFilms: films,
    },
  }
}
