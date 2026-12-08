import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vyana | Your intelligent workspace',
  description: 'Meet Vyana, your intelligent workspace by Vybex Studio.',
}

export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#101010' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className="antialiased">{children}</body></html>
}
