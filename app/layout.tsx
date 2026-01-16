import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google' // Inter - база для Big UI
import Sidebar from '@/app/components/Sidebar'
import MobileNav from '@/app/components/MobileNav'
import FixedPlayer from '@/app/components/FixedPlayer'

// Настраиваем шрифт: Latin, и включаем вариативность
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'DropCult',
  description: 'Music Platform',
  icons: { icon: '/favicon.ico' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#000000',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-black text-white">
        <div className="flex h-screen overflow-hidden">
          
          <Sidebar />

          <main className="flex-1 overflow-y-auto pb-32 md:pb-24 relative bg-[#0a0a0a]">
            {children}
          </main>
        </div>

        <FixedPlayer />
        <MobileNav />
      </body>
    </html>
  )
}