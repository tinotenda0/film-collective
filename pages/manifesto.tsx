import Head from 'next/head'
import Layout from '../components/Layout'

const sections = [
  {
    number: 'I',
    title: 'On what we restore',
    body: [
      'We do not restore films because they are forgotten. Forgetting is not a moral failure. We restore films because the conditions that produced them — censorship, resource scarcity, political surveillance, cultural isolation — are conditions that need to be understood, not because they are exceptional but because they are recurring.',
      'Central and Eastern European cinema from 1945 to 1989 produced some of the most formally radical work of the twentieth century. This is not coincidence. The cinema of constraint invents form because form is the only field in which constraint cannot follow you. A filmmaker who cannot say a thing directly will find a way to say it obliquely, and the oblique sometimes turns out to be the more powerful mode.',
      'We restore these films because they have things to say that have not yet been heard. Not because they are masterpieces (some are, some are not) but because the conditions of their production are not yet past.',
    ],
  },
  {
    number: 'II',
    title: 'On how we choose',
    body: [
      'We do not restore the canonical. The canonical restores itself. We look for films that are formally interesting and historically significant but that have fallen through the gaps of national cultural funding and international distribution circuits.',
      'This means we often work with films that are formally difficult, politically awkward to their country of origin, or simply too strange to have attracted the kind of institutional attention that leads to prior restoration.',
      'We do not have a formula. We have a conversation between Lena and Tomasz that has been running since 2009, that takes in archive screenings and private collections and the reports of collaborating historians, and that produces a list of candidates each year. The list is always longer than the budget. The budget constrains but does not determine the selection.',
    ],
  },
  {
    number: 'III',
    title: 'On restoration ethics',
    body: [
      'We restore to what the film was, not to what we would have it be. This sounds obvious. It is not always obvious in practice. A film shot on 16mm with hand-held camera and available light has a specific visual texture. That texture is part of its meaning. A restoration that removes the grain, sharpens the edges, and corrects the colour to contemporary standards is not restoring the film. It is restoring the subject matter while destroying the form.',
      'We work from original camera negatives where they survive. Where only prints survive, we document the condition and provenance of the print and make the restoration parameters transparent. Our restoration reports are published with each film and are part of the work.',
      'We do not reconstruct missing footage. We document its absence.',
    ],
  },
  {
    number: 'IV',
    title: 'On screening',
    body: [
      'A film is not finished when it is restored. It is finished when it is seen, in a room, with other people, in the dark. This is why we screen.',
      'The screening is not promotional material for the restoration. The restoration is the condition that makes the screening possible. The screening is the point.',
      'We invite historians and critics and surviving collaborators not to add authority to the event but to keep the conversation open. A film made in 1969 Czechoslovakia three months before the Soviet invasion is not a historical document first. It is a film first. The history is context. The film is the thing.',
    ],
  },
  {
    number: 'V',
    title: 'On what we do not do',
    body: [
      'We do not curate in the sense of imposing a narrative on the films we restore. We are not arguing that Eastern European cinema was better than Western European cinema, or that constraint produces better art, or that the films we restore are representative of anything beyond themselves.',
      'We do not claim expertise in the countries and cultures whose films we work with that we do not have. We collaborate with national archives, with surviving filmmakers and their estates, with historians and scholars who know the work in its original context.',
      'We do not move faster than the work requires.',
    ],
  },
]

export default function ManifestoPage() {
  return (
    <Layout>
      <Head>
        <title>Manifesto — Meridian Film Collective</title>
        <meta
          name="description"
          content="Meridian's position on restoration, selection, ethics, and screening. What we do, how we choose, and what we refuse."
        />
        <meta property="og:title" content="Manifesto — Meridian Film Collective" />
        <meta
          property="og:description"
          content="On what we restore, how we choose, restoration ethics, and why we screen."
        />
        <meta property="og:url" content="https://meridianfilm.de/manifesto" />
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
            Our position
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 7vw, 6rem)',
              fontWeight: 400,
              textTransform: 'uppercase',
              lineHeight: 0.9,
              letterSpacing: '-0.02em',
              color: 'var(--color-text)',
              maxWidth: '14ch',
            }}
          >
            Manifesto
          </h1>
        </div>
      </div>

      {/* ─── Opening statement ─── */}
      <div
        style={{
          padding: '7rem 2.5rem',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div
          style={{
            maxWidth: '1360px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '5rem',
          }}
        >
          <div />
          <blockquote
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
              fontWeight: 400,
              textTransform: 'uppercase',
              lineHeight: 1.0,
              color: 'var(--color-text)',
              letterSpacing: '-0.01em',
            }}
          >
            The archive is not a cemetery.
            <br />
            <span style={{ color: 'var(--color-text-muted)' }}>
              It is a place films wait to be heard.
            </span>
          </blockquote>
        </div>
      </div>

      {/* ─── Sections ─── */}
      <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '0 2.5rem 8rem' }}>
        {sections.map((section, i) => (
          <div
            key={section.number}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 2fr',
              gap: '5rem',
              padding: '5rem 0',
              borderBottom:
                i < sections.length - 1
                  ? '1px solid var(--color-border)'
                  : 'none',
              alignItems: 'start',
            }}
          >
            {/* Left: number + title */}
            <div style={{ position: 'sticky', top: '84px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '5rem',
                  fontWeight: 400,
                  color: 'var(--color-border)',
                  lineHeight: 1,
                  marginBottom: '1rem',
                  letterSpacing: '-0.02em',
                  userSelect: 'none',
                }}
              >
                {section.number}
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.375rem',
                  fontWeight: 400,
                  textTransform: 'uppercase',
                  color: 'var(--color-text)',
                  lineHeight: 1.1,
                  letterSpacing: '0.01em',
                  maxWidth: '18ch',
                }}
              >
                {section.title}
              </h2>
              {/* Amber splice mark — the signature */}
              <div
                style={{
                  marginTop: '1.5rem',
                  width: '36px',
                  height: '1.5px',
                  backgroundColor: 'var(--color-accent)',
                }}
              />
            </div>

            {/* Right: body text */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.75rem',
              }}
            >
              {section.body.map((paragraph, j) => (
                <p
                  key={j}
                  style={{
                    fontSize: '1.0625rem',
                    lineHeight: 1.8,
                    color:
                      j === 0
                        ? 'var(--color-text)'
                        : 'var(--color-text-muted)',
                    fontWeight: j === 0 ? 400 : 300,
                    maxWidth: '60ch',
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ─── Closing attribution ─── */}
      <div
        style={{
          borderTop: '1px solid var(--color-border)',
          backgroundColor: 'var(--color-surface)',
          padding: '5rem 2.5rem',
        }}
      >
        <div
          style={{
            maxWidth: '1360px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '5rem',
          }}
        >
          <div />
          <div>
            <div
              style={{
                fontSize: '0.875rem',
                color: 'var(--color-text-muted)',
                marginBottom: '0.375rem',
                fontWeight: 300,
              }}
            >
              Lena Wachtel and Tomasz Bryl
            </div>
            <div
              style={{
                fontSize: '0.8125rem',
                color: 'var(--color-text-subtle)',
                letterSpacing: '0.05em',
              }}
            >
              Berlin, 2009. Revised 2019.
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
