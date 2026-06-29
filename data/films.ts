import type { Film } from '../types'

export const films: Film[] = [
  {
    slug: 'the-salt-road',
    title: 'The Salt Road',
    director: 'Ion Popescu-Gopo',
    year: 1974,
    country: 'Romania',
    runtime: '103 min',
    language: 'Romanian with English subtitles',
    genre: ['Drama', 'Historical'],
    synopsis:
      'A salt merchant navigates the Carpathian mountain pass during the final years of Ottoman rule, carrying encoded messages between partisan villages. Shot entirely on location in natural light over two winters, this is Popescu-Gopo\'s most formally rigorous work, built around silences rather than dialogue.',
    posterClass: 'poster-amber',
    featured: true,
    restorationNote: '4K restoration from original camera negative. Commissioned by Meridian, completed 2023.',
  },
  {
    slug: 'chimney-boys',
    title: 'Chimney Boys',
    director: 'Feliks Falk',
    year: 1983,
    country: 'Poland',
    runtime: '89 min',
    language: 'Polish with English subtitles',
    genre: ['Drama', 'Social realism'],
    synopsis:
      'Three chimney sweeps navigate the bureaucratic labyrinth of late-Communist Warsaw in this deadpan masterwork from Falk, a key figure in the Cinema of Moral Anxiety movement. The film was shelved by state censors for three years following production.',
    posterClass: 'poster-slate',
    featured: true,
    restorationNote: 'New 2K restoration from archival print. Colour corrected with original director of photography.',
  },
  {
    slug: 'threshold',
    title: 'Threshold',
    director: 'Evald Schorm',
    year: 1969,
    country: 'Czechoslovakia',
    runtime: '94 min',
    language: 'Czech with English subtitles',
    genre: ['Drama', 'Czech New Wave'],
    synopsis:
      'A factory engineer begins questioning everything around him. Shot three months before the Soviet invasion, Schorm\'s final completed feature carries a weight he could not have anticipated. Widely considered the last film of the Czech New Wave.',
    posterClass: 'poster-indigo',
    featured: true,
    restorationNote: 'Restored from the sole surviving 35mm print, held at the Narodni Filmovy Archiv, Prague.',
  },
  {
    slug: 'the-inheritance-of-rain',
    title: 'The Inheritance of Rain',
    director: 'Ildiko Enyedi',
    year: 2001,
    country: 'Hungary',
    runtime: '118 min',
    language: 'Hungarian with English subtitles',
    genre: ['Drama', 'Magic realism'],
    synopsis:
      'A woman inherits her grandmother\'s farmhouse and discovers a room that appears to exist at a slight temporal offset. Enyedi\'s most personal film and her most formally adventurous, shot on 16mm and blown up to 35mm for theatrical release.',
    posterClass: 'poster-teal',
  },
  {
    slug: 'cassandra-protocol',
    title: 'Cassandra Protocol',
    director: 'Christian Petzold',
    year: 2018,
    country: 'Germany',
    runtime: '127 min',
    language: 'German with English subtitles',
    genre: ['Drama', 'Thriller'],
    synopsis:
      'A climate researcher in Hamburg begins receiving model output that predicts events too specifically to be coincidence. Shot entirely on reversal film stock to achieve a quality of light that digital cannot replicate. Co-production with ARTE France.',
    posterClass: 'poster-green',
  },
  {
    slug: 'silent-border',
    title: 'Silent Border',
    director: 'Dušan Makavejev',
    year: 1978,
    country: 'Yugoslavia',
    runtime: '97 min',
    language: 'Serbian with English subtitles',
    genre: ['Drama', 'Political'],
    synopsis:
      'A Yugoslav border guard near the Albanian frontier develops a weekly routine with a shepherd who crosses without speaking. Makavejev at his most restrained. The film was produced during Makavejev\'s exile from Yugoslavia and never screened there during his lifetime.',
    posterClass: 'poster-rose',
    restorationNote: '4K restoration commissioned by the Makavejev Estate and Meridian Film Collective, 2024.',
  },
]

export function getFilmBySlug(slug: string): Film | undefined {
  return films.find((f) => f.slug === slug)
}

export function getFeaturedFilms(): Film[] {
  return films.filter((f) => f.featured)
}
