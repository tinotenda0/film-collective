export interface Film {
  slug: string
  title: string
  director: string
  year: number
  country: string
  runtime: string
  language: string
  genre: string[]
  synopsis: string
  posterClass: string
  featured?: boolean
  restorationNote?: string
}

export interface Screening {
  id: string
  date: string
  time: string
  filmTitle: string
  venue: string
  city: string
  country: string
  presenter?: string
  tickets: string
  soldOut?: boolean
  notes?: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  imageUrl: string
}
