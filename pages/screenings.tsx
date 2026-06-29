import Head from 'next/head'
import Layout from '../components/Layout'
import { screenings } from '../data/screenings'
import type { Screening } from '../types'

const jsonLd = screenings.map((s) => ({
  '@context': 'https://schema.org',
  '@type': 'ScreeningEvent',
  name: s.filmTitle,
  startDate: `${s.date}T${s.time}:00`,
  location: {
    '@type': 'MovieTheater',
    name: s.venue,
    address: {
      '@type': 'PostalAddress',
      addressLocality: s.city,
      addressCountry: s.country,
    },
  },
  organizer: {
    '@type': 'Organization',
    name: 'Meridian Film Collective',
    url: 'https://meridianfilm.de',
  },
  offers: {
    '@type': 'Offer',
    price: s.tickets.split('/')[0].trim().replace(/[^0-9]/g, ''),
    priceCurrency: 'EUR',
    availability: s.soldOut
      ? 'https://schema.org/SoldOut'
      : 'https://schema.org/InStock',
  },
}))

interface ScreeningsPageProps {
  allScreenings: Screening[]
}

export default function ScreeningsPage({ allScreenings }: ScreeningsPageProps) {
  const grouped = groupByMonth(allScreenings)

  return (
    <Layout>
      <Head>
        <title>Screenings — Meridian Film Collective</title>
        <meta
          name="description"
          content="Upcoming Meridian screenings in Berlin, London, Vienna, New York, and Paris. Each event is followed by a discussion with a film historian or surviving collaborator."
        />
        <meta property="og:title" content="Screenings — Meridian Film Collective" />
        <meta
          property="og:description"
          content="Monthly events across five cities, July to September 2026."
        />
        <meta property="og:url" content="https://meridianfilm.de/screenings" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
            Events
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
              Screenings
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
              Each Meridian screening is accompanied by an introduction and
              post-film discussion. We invite historians, critics, and where
              possible the surviving filmmakers and collaborators.
            </p>
          </div>
        </div>
      </div>

      {/* ─── Screening list by month ─── */}
      <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '4rem 2.5rem 8rem' }}>
        {Object.entries(grouped).map(([month, monthScreenings]) => (
          <div key={month} style={{ marginBottom: '4rem' }}>
            {/* Month header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '2rem',
                marginBottom: '2rem',
              }}
            >
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.5rem',
                  fontWeight: 400,
                  textTransform: 'uppercase',
                  color: 'var(--color-text)',
                  lineHeight: 1,
                  letterSpacing: '-0.01em',
                }}
              >
                {month}
              </h2>
              <div
                style={{
                  flex: 1,
                  height: '1px',
                  backgroundColor: 'var(--color-border)',
                }}
              />
              <span
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-text-subtle)',
                }}
              >
                {monthScreenings.length} event{monthScreenings.length > 1 ? 's' : ''}
              </span>
            </div>

            {/* Screenings */}
            {monthScreenings.map((s) => (
              <ScreeningRow key={s.id} screening={s} />
            ))}
          </div>
        ))}
      </div>

      {/* ─── Venue info ─── */}
      <div
        style={{
          borderTop: '1px solid var(--color-border)',
          backgroundColor: 'var(--color-surface)',
          padding: '5rem 2.5rem',
        }}
      >
        <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
          <div className="eyebrow" style={{ marginBottom: '2.5rem' }}>
            Partner venues
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2.5rem',
            }}
          >
            {[
              {
                venue: 'HAU Hebbel am Ufer',
                city: 'Berlin',
                note: 'HAU1 and HAU2 screens. Our primary Berlin venue since 2012.',
              },
              {
                venue: 'ICA Cinema',
                city: 'London',
                note: 'The ICA houses our UK screenings and co-presents our annual London programme.',
              },
              {
                venue: 'Anthology Film Archives',
                city: 'New York',
                note: 'Our North American partner since 2019. Essential Archive cinema.',
              },
              {
                venue: 'Cinema Paradiso',
                city: 'Vienna',
                note: 'The Viennese venue most sympathetic to our programming philosophy.',
              },
              {
                venue: 'Forum des images',
                city: 'Paris',
                note: 'Co-presents our French screenings alongside our ACID partnership.',
              },
              {
                venue: 'Kino Babylon',
                city: 'Berlin',
                note: 'A second Berlin venue with exceptional projection standards.',
              },
            ].map((v) => (
              <div
                key={v.venue}
                style={{
                  padding: '1.5rem',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div
                  style={{
                    fontSize: '0.9375rem',
                    fontWeight: 600,
                    color: 'var(--color-text)',
                    marginBottom: '0.25rem',
                  }}
                >
                  {v.venue}
                </div>
                <div
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--color-accent)',
                    marginBottom: '0.75rem',
                    fontWeight: 500,
                    letterSpacing: '0.05em',
                  }}
                >
                  {v.city}
                </div>
                <p
                  style={{
                    fontSize: '0.875rem',
                    lineHeight: 1.65,
                    color: 'var(--color-text-muted)',
                    fontWeight: 300,
                  }}
                >
                  {v.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}

function ScreeningRow({ screening: s }: { screening: Screening }) {
  const date = new Date(s.date)

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '120px 1fr auto',
        gap: '2.5rem',
        alignItems: 'start',
        padding: '2rem 0',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      {/* Date block */}
      <div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2rem',
            fontWeight: 400,
            color: 'var(--color-text)',
            lineHeight: 1,
            textTransform: 'uppercase',
          }}
        >
          {date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
        </div>
        <div
          style={{
            fontSize: '0.75rem',
            color: 'var(--color-text-muted)',
            marginTop: '0.375rem',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {s.time}
        </div>
      </div>

      {/* Details */}
      <div>
        <div
          style={{
            fontSize: '1.125rem',
            fontWeight: 500,
            color: 'var(--color-text)',
            marginBottom: '0.375rem',
          }}
        >
          {s.filmTitle}
        </div>
        <div
          style={{
            fontSize: '0.875rem',
            color: 'var(--color-text-muted)',
            marginBottom: '0.625rem',
          }}
        >
          {s.venue} / {s.city}, {s.country}
        </div>
        {s.presenter && (
          <div
            style={{
              fontSize: '0.8125rem',
              color: 'var(--color-text-subtle)',
              fontStyle: 'italic',
              fontWeight: 300,
            }}
          >
            {s.presenter}
          </div>
        )}
        {s.notes && (
          <div
            style={{
              marginTop: '0.75rem',
              fontSize: '0.8125rem',
              lineHeight: 1.6,
              color: 'var(--color-text-muted)',
              padding: '0.75rem',
              borderLeft: '2px solid var(--color-accent)',
              backgroundColor: 'oklch(73% 0.16 55 / 0.04)',
              fontWeight: 300,
            }}
          >
            {s.notes}
          </div>
        )}
      </div>

      {/* Status + price */}
      <div style={{ textAlign: 'right' }}>
        <div
          style={{
            fontSize: '0.875rem',
            color: 'var(--color-text-muted)',
            marginBottom: '0.5rem',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {s.tickets}
        </div>
        {s.soldOut ? (
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.625rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-text-subtle)',
              border: '1px solid var(--color-border)',
              padding: '0.3rem 0.7rem',
            }}
          >
            Sold out
          </span>
        ) : (
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.625rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-accent)',
              border: '1px solid oklch(73% 0.16 55 / 0.3)',
              padding: '0.3rem 0.7rem',
            }}
          >
            Available
          </span>
        )}
      </div>
    </div>
  )
}

function groupByMonth(screenings: Screening[]): Record<string, Screening[]> {
  return screenings.reduce<Record<string, Screening[]>>((acc, s) => {
    const month = new Date(s.date).toLocaleDateString('en-GB', {
      month: 'long',
      year: 'numeric',
    })
    if (!acc[month]) acc[month] = []
    acc[month].push(s)
    return acc
  }, {})
}

export async function getStaticProps() {
  return {
    props: {
      allScreenings: screenings,
    },
  }
}
