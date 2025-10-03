import React from 'react';
import Link from 'next/link';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f4f5' }}>
      
      {/* Sidebar */}
      <aside
        style={{
          width: '260px',
          backgroundColor: '#1f2937', // gris foncé
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          padding: '1.5rem',
        }}
      >
        <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>Mon Dashboard</h2>

        <nav style={{ flex: 1 }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{ marginBottom: '1rem' }}>
              <Link href="/dashboard" style={{ color: '#fff', textDecoration: 'none' }}>
                Champ Infini
              </Link>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <Link href="/dashboard/cms" style={{ color: '#fff', textDecoration: 'none' }}>
                CMS Sanity
              </Link>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <Link href="/dashboard/settings" style={{ color: '#fff', textDecoration: 'none' }}>
                Paramètres
              </Link>
            </li>
          </ul>
        </nav>

        <footer style={{ fontSize: '0.85rem', marginTop: 'auto' }}>
          &copy; {new Date().getFullYear()} Mon App
        </footer>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, padding: '2rem', overflowX: 'auto' }}>
        {children}
      </main>
    </div>
  );
}
