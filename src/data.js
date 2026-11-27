import { Container, Ship, ShieldCheck, Globe, Route } from 'lucide-react'

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export const stats = [
  { value: '5', label: 'Core services' },
  { value: '360°', label: 'Cargo coordination' },
  { value: '1', label: 'Trusted partner' },
]

export const highlights = [
  'Clear, timely communication',
  'Coordinated from port to delivery',
  'Solutions tailored to your cargo',
  'Compliance-minded operations',
]

export const services = [
  {
    icon: Container,
    title: 'Container Transportation & Haulage',
    description:
      'Dependable movement of containerized cargo from ports to warehouses, facilities, and final destinations.',
  },
  {
    icon: Ship,
    title: 'Port Clearing Services',
    description:
      'Coordinated port clearance that keeps documentation, cargo handling, and release moving efficiently.',
  },
  {
    icon: ShieldCheck,
    title: 'Local Customs Clearing',
    description:
      'Knowledgeable local customs support designed to simplify compliance and reduce avoidable delays.',
  },
  {
    icon: Globe,
    title: 'Cross-Border Logistics',
    description:
      'Connected freight coordination across borders, with clear communication at every stage of the journey.',
  },
  {
    icon: Route,
    title: 'End-to-End Logistics Solutions',
    description:
      'One accountable logistics partner—from planning and clearance through transportation and delivery.',
    wide: true,
  },
]

export const steps = [
  {
    title: 'Tell us what is moving',
    description: 'Share your cargo type, route, destination, and timeline with our team.',
  },
  {
    title: 'We coordinate the details',
    description: 'We align clearance, documentation, transport, and delivery requirements.',
  },
  {
    title: 'Your cargo moves',
    description: 'We stay connected through the journey until your goods reach their destination.',
  },
]

export const CONTACT_EMAIL = 'info@kalfredmultiinvestment.com'
