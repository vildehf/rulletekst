import type { Metadata } from 'next'
import React from 'react'
import './styles.css'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Filmklubben Rulletekst',
  description: 'Filmanmeldelser, artikler og spennende filmkvelder hos Filmklubben Rulletekst.',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="no">
      <body>
        <div className="app-container">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}
