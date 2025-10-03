import '../style/global.css'
import React from 'react'
import Navbar from '@/components/Navbar'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="app-body">
        <header className="app-header">
          <h1>Champ Infini</h1>
          <Navbar /> {/* ← Menu réutilisable */}
        </header>

        <main style={{ flex: 1 }}>
          {children}
        </main>

        <footer className="app-footer">
          &copy; 2025 - Champ Infini
        </footer>
      </body>
    </html>
  )
}
