import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SCARRED & LOUD',
  description: 'Fail Loud. No Shame. No Filter.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
