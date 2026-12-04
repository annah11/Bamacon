export type ProjectStatus = 'Under construction' | 'Completed'

export interface FloorPlan {
  name: string
  image: string
}

export interface Project {
  slug: string
  name: string
  district: string
  status: ProjectStatus
  category: string
  structure: string
  bedrooms: string
  parking: string
  address: string
  mapQuery: string
  tagline: string
  description: string[]
  features: string[]
  cover: string
  gallery: string[]
  video?: string
  plans: FloorPlan[]
}

const plan = (prefix: string, type: string, label = `Type ${type.toUpperCase()}`): FloorPlan => ({
  name: label,
  image: `/images/plans/${prefix}-type-${type}.webp`,
})

export const projects: Project[] = [
  {
    slug: 'kazanchis',
    name: 'Kazanchis',
    district: 'Kazanchis',
    status: 'Under construction',
    category: 'Mixed-use apartments',
    structure: '4B + G + 23',
    bedrooms: '1 – 3 bedrooms',
    parking: '160 cars',
    address: 'Kazanchis, near St. Urael Church, Addis Ababa',
    mapQuery: '9.013878,38.774372',
    tagline: 'Twenty-three storeys above the new heart of Addis Ababa.',
    description: [
      'City Life Apartment Building stands as a testament to modern architecture and sophisticated urban living in the heart of Addis Ababa. Strategically located in the vibrant Kazanchis area, near the renowned St. Urael Church, the project captures the essence of contemporary city life.',
      'Kazanchis is celebrated for its dynamic blend of residential, commercial and cultural landmarks, making it one of the most sought-after neighbourhoods in the capital. Residents enjoy unmatched convenience with proximity to shops, restaurants, offices and entertainment hubs, all while being part of a secure and thoughtfully designed community.',
    ],
    features: ['Reception & waiting areas', 'Elevators', 'Standby generators', 'Water reservoir', 'Gymnasium', 'Running track', 'Rooftop garden', 'Shops & offices'],
    cover: '/images/projects/kazanchis-night.webp',
    gallery: ['/images/projects/kazanchis-night.webp', '/images/projects/kazanchis-day.webp'],
    plans: [plan('kazanchis', 'o'), plan('kazanchis', 'p')],
  },
  {
    slug: 'bambis',
    name: 'Bambis',
    district: 'Kazanchis',
    status: 'Under construction',
    category: 'Residential high-rise',
    structure: '4B + G + 22',
    bedrooms: '1 – 2 bedrooms',
    parking: 'Four-level basement',
    address: 'In front of Bambis Supermarket, Addis Ababa',
    mapQuery: 'Bambis Supermarket, Addis Ababa',
    tagline: 'Twenty-two floors of considered living, opposite Bambis.',
    description: [
      'Bambis is a modern high-rise residential building located in front of Bambis Supermarket, rising 4B + G + 22 floors with thoughtfully designed one- and two-bedroom apartments.',
      'The building offers secured parking, reception and waiting areas, standby generators, shops, elevators, offices, a gym, a spa centre and a rooftop garden for relaxation.',
    ],
    features: ['Spa & fitness centre', 'Reception & waiting areas', 'Elevators', 'Standby generators', 'Water reservoir', 'Running track', 'Rooftop garden', 'Shops & offices'],
    cover: '/images/projects/bambis.webp',
    gallery: ['/images/projects/bambis.webp', '/images/projects/bambis-street.webp'],
    plans: [
      plan('bambis', 'a', 'Type A · 1 Bed'),
      plan('bambis', 'b', 'Type B · 2 Bed'),
      plan('bambis', 'c', 'Type C · 2 Bed'),
      plan('bambis', 'd', 'Type D · 2 Bed'),
      plan('bambis', 'e', 'Type E · 2 Bed'),
      plan('bambis', 'f', 'Type F · 2 Bed'),
      plan('bambis', 'g', 'Type G · 2 Bed'),
    ],
  },
  {
    slug: 'atlas',
    name: 'Bole Atlas',
    district: 'Bole',
    status: 'Under construction',
    category: 'Residential apartments',
    structure: '3B + G + 16',
    bedrooms: '1 – 3 bedrooms',
    parking: 'Three-level basement',
    address: 'Bole Atlas, next to Ghana Street, Addis Ababa',
    mapQuery: 'Ghana Street, Bole Atlas, Addis Ababa',
    tagline: 'Sixteen storeys, six residences a floor, a garden on the roof.',
    description: [
      'The site is located around Atlas, a few metres from Ghana Street — the street running from Atlas to St. Urael Church. It is a 3B + G + 16 apartment building with rooftop facilities, designed to have six apartments per floor.',
      'Automatic generators, a dedicated water reservoir and its operational technologies provide uninterrupted daily water and electricity, alongside full security and safety systems. The rooftop garden gives you and your children a place for social interaction and occasional family programmes.',
    ],
    features: ['Six residences per floor', 'Spa & fitness centre', 'Reception & waiting areas', 'Elevators', 'Standby generators', 'Water reservoir', 'Children’s play area', 'Rooftop garden'],
    cover: '/images/projects/atlas.webp',
    gallery: ['/images/projects/atlas.webp'],
    video: '/videos/atlas.mp4',
    plans: ['a', 'b', 'c', 'd', 'e', 'f'].map((type) => plan('atlas', type)),
  },
  {
    slug: 'midtown-apartments-piyassa',
    name: 'Midtown Apartments',
    district: 'Piyassa',
    status: 'Under construction',
    category: 'Residential apartments',
    structure: '2B + G + 15 + Terrace',
    bedrooms: '2 – 3 bedrooms',
    parking: '110 cars · car lift',
    address: 'Colson Street, Piyassa, in front of Friendship Park, Addis Ababa',
    mapQuery: 'Piassa, Addis Ababa',
    tagline: 'Four residences per floor, facing Friendship Park.',
    description: [
      'Bamacon Midtown Apartments is a premium 2B + G + 15 + terrace fully residential development, thoughtfully designed for modern urban living. Each floor features four well-planned units, offering a sense of privacy and comfort.',
      'The development provides a selection of two- and three-bedroom apartments, crafted with functional layouts and contemporary finishes to suit diverse lifestyles. Residents enjoy a gym, terrace space and a car lift system that ensures convenient and efficient parking.',
    ],
    features: ['Four residences per floor', 'Car lift system', 'Gymnasium', 'Terrace', 'Elevators', 'Standby generators', 'Water reservoir', 'Garden'],
    cover: '/images/projects/midtown.webp',
    gallery: ['/images/projects/midtown.webp', '/images/projects/midtown-street.webp', '/images/projects/midtown-upper.webp'],
    plans: [],
  },
  {
    slug: 'parkside-apartments-piyassa',
    name: 'Parkside Apartments',
    district: 'Piyassa',
    status: 'Under construction',
    category: 'Residential apartments',
    structure: '2B + G + 15 + Terrace',
    bedrooms: '1 – 3 bedrooms',
    parking: '110 cars',
    address: 'Piyassa, in front of Friendship Park, Addis Ababa',
    mapQuery: 'Piassa, Addis Ababa',
    tagline: 'Life beside Friendship Park, in historic Piyassa.',
    description: [
      'Parkside sits in Piyassa, beside Friendship Park. It is a 2B + G + 15 apartment building with rooftop terrace facilities, designed with five apartments per floor for a sense of privacy and comfort.',
      'A gym, terrace space and efficient parking complete the everyday. A selection of one-, two- and three-bedroom apartments, crafted with functional layouts, gives families a place for social interaction and modern urban living.',
    ],
    features: ['Five residences per floor', 'Gymnasium', 'Rooftop terrace', 'Elevators', 'Standby generators', 'Water reservoir', 'Shops & offices', 'Garden'],
    cover: '/images/projects/parkside.webp',
    gallery: ['/images/projects/parkside.webp'],
    plans: [],
  },
  {
    slug: 'alpha',
    name: 'Alpha',
    district: 'Bole',
    status: 'Completed',
    category: 'Mixed-use tower',
    structure: 'B + G + 9',
    bedrooms: '1 – 3 bedrooms',
    parking: 'Multi-level basement',
    address: 'Bole Mega, next to Bole International Airport, Addis Ababa',
    mapQuery: 'Bole International Airport, Addis Ababa',
    tagline: 'Delivered, sold out, and still our benchmark.',
    description: [
      'Alpha stands as a premier completed and fully delivered mixed-use development by Bamacon Real Estate in a highly sought-after commercial hub of Addis Ababa.',
      'This contemporary tower features secure multi-level basement parking, vibrant lower commercial floors dedicated to premium shops and recreation, and luxury residential apartments crowned by a panoramic rooftop terrace. As a 100% sold-out project, Alpha is our hallmark for structural excellence, investment value and architectural engineering in Ethiopia.',
    ],
    features: ['100% sold out', 'Basement parking', 'Commercial floors', 'Shops & recreation', 'Rooftop terrace', 'Standby generators', 'Water reservoir', '24/7 security'],
    cover: '/images/projects/alpha-aerial.webp',
    gallery: ['/images/projects/alpha-aerial.webp', '/images/projects/alpha-views.webp'],
    video: '/videos/alpha.mp4',
    plans: [],
  },
]

export const findProject = (slug?: string) => projects.find((project) => project.slug === slug)

export const getNextProject = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug)
  return projects[(index + 1) % projects.length]
}
