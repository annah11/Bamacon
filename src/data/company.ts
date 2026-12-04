import { Car, Droplets, Dumbbell, ShieldCheck, ShoppingBag, Trash2, Trees, Zap, type LucideIcon } from 'lucide-react'

export const contact = {
  hotline: '8770',
  phone: '+251 905 400 004',
  phoneHref: 'tel:+251905400004',
  email: 'info@bamaconrealestate.et',
  office: 'Bloom Tower, Kazanchis',
  officeDetail: 'Next to Intercontinental Hotel, Addis Ababa',
  mapQuery: 'InterContinental Addis, Kazanchis, Addis Ababa',
}

export interface Stat {
  value: number
  suffix: string
  label: string
}

export const stats: Stat[] = [
  { value: 20, suffix: '+', label: 'Years of construction expertise' },
  { value: 40, suffix: '+', label: 'Projects delivered' },
  { value: 5000, suffix: '+', label: 'Units delivered' },
  { value: 18, suffix: 'M+', label: 'Square metres constructed' },
]

export const sectors = [
  {
    title: 'Mixed use',
    description: 'Convenience and comfort come together in our mixed-use properties, offering luxury apartments that cater to your needs.',
  },
  {
    title: 'Residential',
    description: 'We design welcoming spaces that foster community and comfort, offering exceptional living experiences in Addis Ababa.',
  },
]

export const values = [
  {
    title: 'Innovative modern designs',
    description: 'Our strive for excellence allows us to set new standards for design, craftsmanship and inspired lifestyle.',
  },
  {
    title: 'Client-centred approach',
    description: 'You, our clients, are at the centre of everything we do. This inspires our teams across service and delivery.',
  },
  {
    title: 'Expertise you can trust',
    description: 'With over twenty years of delivering communities in Ethiopia, we are known for our excellent finishes and quality service.',
  },
  {
    title: 'High-return locations',
    description: 'Each project location is selected to provide a high return for buyers, based on a variety of factors.',
  },
  {
    title: 'Security and compliance',
    description: 'We maintain trust by ensuring transparency and professional conduct in every aspect of what we do.',
  },
]

export const pillars = [
  {
    title: 'Our mission',
    description: 'To help individuals and families achieve their real estate aspirations through tailored solutions and exceptional service.',
  },
  {
    title: 'Our vision',
    description: 'To lead the real estate industry in East Africa by setting new standards in integrity, innovation and excellence.',
  },
  {
    title: 'Our core values',
    description: 'Expertise you can trust. Innovative, modern designs. Prime locations. Dedicated support.',
  },
]

export const companies = [
  {
    name: 'Bamacon Construction',
    focus: 'General contracting',
    description: 'The foundation of our holding group, recognised for developing a diverse range of projects — offices, apartments, mixed-use buildings, hotels and factories — with high-quality, cost-effective construction.',
  },
  {
    name: 'Anchor Foundation Specialist',
    focus: 'Deep foundations',
    description: 'A deep and reinforced foundation for every building standing tall in East Africa’s skyline, providing the excavation and reinforcement needed for the buildings we live, work and play in.',
  },
  {
    name: 'Bamamix',
    focus: 'Ready-mix concrete',
    description: 'Our production plants produce 400,000 m³ of ready-mix concrete per year, playing a pivotal role in shaping the East African real estate market.',
  },
  {
    name: 'Alpha Post Tension',
    focus: 'Structural systems',
    description: 'As demand grows for more efficient structural forms, Alpha Post Tension serves as a backbone of East Africa’s construction industry through consultancy, implementation and ongoing management.',
  },
  {
    name: 'Ultimate Chemicals',
    focus: 'Construction chemicals',
    description: 'One of the largest suppliers of chemicals to East Africa’s construction industry and the first producer of Polycarboxylate Ether in Ethiopia.',
  },
  {
    name: 'Tower Engineering Consultancy',
    focus: 'Vertical transport',
    description: 'A licensed distributor of OTIS elevators. We consult, import, install and maintain elevators and escalators across East Africa.',
  },
  {
    name: 'Fitcon',
    focus: 'Interior finishing',
    description: 'Finishing is what turns buildings into homes. Fitcon handles procurement and installation of finishing materials — the bridge from construction project to finished facility.',
  },
]

export const ceo = {
  name: 'Eng. Girma Gelaw',
  role: 'Chief Executive Officer',
  quote: 'Your trust fuels our passion for excellence.',
  portrait: '/images/ceo.webp',
  message: [
    'With over twenty years of construction expertise and five years of real estate development, Bamacon Real Estate continues to shape Addis Ababa’s skyline with premium apartments, commercial spaces and world-class amenities.',
    'Our projects are strategically located, thoughtfully designed and built using cutting-edge technology — ensuring comfort, high value and strong returns on investment. We pride ourselves on fast project delivery and an unwavering commitment to quality.',
  ],
}

export const testimonial = {
  quote: 'Bamacon Real Estate is an extension of Bamacon Engineering, building standard and luxurious residential and commercial real estate across Addis Ababa.',
  author: 'Real estate buyer',
}

export interface Amenity {
  icon: LucideIcon
  title: string
  description: string
}

export const amenities: Amenity[] = [
  { icon: Car, title: 'Parking garage', description: 'Secure, safe basement parking for residents.' },
  { icon: ShieldCheck, title: '24/7 security', description: 'On-site security available around the clock.' },
  { icon: Dumbbell, title: 'Fitness centre', description: 'On-site facility for health and wellness.' },
  { icon: Zap, title: 'Uninterrupted power', description: 'Standby generators for consistent power.' },
  { icon: Trees, title: 'Rooftop garden', description: 'A green escape with views over the city.' },
  { icon: Droplets, title: 'Water supply', description: 'Reliable storage for a consistent supply.' },
  { icon: ShoppingBag, title: 'Shops & markets', description: 'Everyday convenience close at hand.' },
  { icon: Trash2, title: 'Garbage chute', description: 'Easy and hygienic waste disposal.' },
]
