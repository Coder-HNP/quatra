import React from 'react'
import Head from 'next/head'
import Navbar from './Navbar'
import Footer from './Footer'

const Layout: React.FC<{children: React.ReactNode, title?: string}> = ({children, title}) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Head>
        <title>{title ? `${title} | Quatra Innovations` : 'Quatra Innovations — Indian Rugged Innovations for the World'}</title>
        <meta name="description" content="Quatra Innovations — Smart surveillance begins with clarity. Indian rugged innovations for the world." />
        <meta property="og:title" content={title ? `${title} | Quatra Innovations` : 'Quatra Innovations'} />
        <meta property="og:description" content="Smart surveillance starts with clarity. LensClear keeps CCTV lenses clean and cameras delivering reliable, crisp footage — automatically." />
        <link rel="icon" href="/images/quatra-logo.png" />
      </Head>
      <Navbar />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
