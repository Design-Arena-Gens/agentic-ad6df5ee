import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Amazon Clone - Shop Online',
  description: 'Your one-stop shop for everything',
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
