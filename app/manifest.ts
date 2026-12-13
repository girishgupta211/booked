import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Booked — Outcome-Based AI Sales Agent',
    short_name: 'Booked',
    description:
      'Autonomous AI sales agent governed by Stripe Billing: pay $0/seat and only for verified sales outcomes.',
    start_url: '/',
    display: 'standalone',
    background_color: '#020617',
    theme_color: '#10b981',
  }
}
