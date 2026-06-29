import Head from 'next/head'
import Layout from '../components/Layout'
import { team } from '../data/team'

export default function CollectivePage() {
  return (
    <Layout>
      <Head>
        <title>The Collective — Meridian Film Collective</title>
        <meta
          name="description"
          content="Meet the four people behind Meridian: archivists, programmers, and restoration specialists dedicated to Central and Eastern European cinema."
        />
        <meta property="og:title" content="The Collective — Meridian Film Collective" />
        <meta
          property="og:description"
          content="Lena Wachtel, Tomasz Bryl, Ana Luisa Ferreira, and Markus Holl. Founded Berlin, 2009."
        />
        <meta property="og:url" content="https://meridianfilm.de/collective" />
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
            Who we are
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
              The Collective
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
              Meridian was founded in Berlin in 2009 by Lena Wachtel and Tomasz Bryl.
              Today the collective numbers four full-time members and a network of
              collaborating archivists, translators, and historians across twelve
              countries.
            </p>
          </div>
        </div>
      </div>

      {/* ─── Team grid ─── */}
      {/*
        NOTE: Team member photos below use raw <img> tags instead of next/image.
        Orino should flag these as candidates for next/image replacement
        to enable automatic optimisation, lazy loading, and size attributes.
      */}
      <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '6rem 2.5rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '4rem 5rem',
          }}
        >
          {team.map((member) => (
            <div key={member.id}>
              {/* Raw <img> tag — intentional for Orino to detect */}
              <img
                src={member.imageUrl}
                alt={member.name}
                style={{
                  width: '100%',
                  height: '320px',
                  objectFit: 'cover',
                  display: 'block',
                  marginBottom: '1.75rem',
                  backgroundColor: 'var(--color-surface)',
                  filter: 'grayscale(20%)',
                }}
              />
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '1.25rem',
                  marginBottom: '0.5rem',
                }}
              >
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.75rem',
                    fontWeight: 400,
                    textTransform: 'uppercase',
                    letterSpacing: '-0.005em',
                    color: 'var(--color-text)',
                    lineHeight: 1,
                  }}
                >
                  {member.name}
                </h2>
                <span
                  style={{
                    fontSize: '0.6875rem',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent)',
                  }}
                >
                  {member.role}
                </span>
              </div>
              <p
                style={{
                  fontSize: '0.9375rem',
                  lineHeight: 1.75,
                  color: 'var(--color-text-muted)',
                  fontWeight: 300,
                  maxWidth: '54ch',
                }}
              >
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Partners section ─── */}
      <div
        style={{
          borderTop: '1px solid var(--color-border)',
          backgroundColor: 'var(--color-surface)',
          padding: '5rem 2.5rem',
        }}
      >
        <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
          <div className="eyebrow" style={{ marginBottom: '2.5rem' }}>
            Institutional partners
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            {[
              {
                name: 'Narodni Filmovy Archiv',
                location: 'Prague',
                note: 'Czech print access since 2011',
              },
              {
                name: 'Filmoteka Narodowa',
                location: 'Warsaw',
                note: 'Polish cinema collaboration since 2013',
              },
              {
                name: 'Bundesarchiv-Filmarchiv',
                location: 'Koblenz',
                note: 'German archive partner since 2009',
              },
              {
                name: 'Magyar Nemzeti Filmarchivum',
                location: 'Budapest',
                note: 'Hungarian partnership since 2017',
              },
              {
                name: 'Cinemateca Romana',
                location: 'Bucharest',
                note: 'Romanian cinema archive partner',
              },
              {
                name: 'JA Film Archive',
                location: 'Belgrade',
                note: 'Yugoslav cinema access since 2020',
              },
            ].map((partner, i) => (
              <div
                key={partner.name}
                style={{
                  padding: '2rem',
                  borderBottom: '1px solid var(--color-border)',
                  borderLeft: i % 3 === 0 ? 'none' : '1px solid var(--color-border)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.9375rem',
                    fontWeight: 600,
                    color: 'var(--color-text)',
                    marginBottom: '0.25rem',
                  }}
                >
                  {partner.name}
                </div>
                <div
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--color-accent)',
                    marginBottom: '0.625rem',
                    fontWeight: 400,
                  }}
                >
                  {partner.location}
                </div>
                <div
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--color-text-subtle)',
                    fontWeight: 300,
                  }}
                >
                  {partner.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}
