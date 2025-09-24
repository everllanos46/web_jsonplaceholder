import '../styles/globals.css'
import Providers from './providers'
import React from 'react'

export const metadata = {
  title: 'JSONPlaceholder App',
  description: 'Demo con Next.js 14, React 18 y TypeScript',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Providers>
          <main className="p-6">{children}</main>
        </Providers>
      </body>
    </html>
  )
}