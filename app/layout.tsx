import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Team Meeting Energy Optimizer',
  description: 'Schedule meetings based on team energy and productivity patterns'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="18702d9d-5295-4054-8d09-542b4c5927be"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
