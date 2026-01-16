'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Home, Users, Search, User, Plus } from 'lucide-react' // Иконки

export default function MobileNav() {
  const pathname = usePathname()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => setUser(user))
  }, [])

  const isActive = (path: string) => pathname === path

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-t border-white/10 h-[80px] flex items-start pt-4 justify-around z-50 pb-safe">
      
      {/* Кнопка */}
      <Link href="/" className={`flex flex-col items-center gap-1 transition-colors ${isActive('/') ? 'text-white' : 'text-zinc-600'}`}>
        <Home size={24} strokeWidth={isActive('/') ? 3 : 2} />
      </Link>

      <Link href="/artists" className={`flex flex-col items-center gap-1 transition-colors ${isActive('/artists') ? 'text-white' : 'text-zinc-600'}`}>
        <Users size={24} strokeWidth={isActive('/artists') ? 3 : 2} />
      </Link>

      {/* Центральная кнопка (Upload) */}
      {user && (
        <Link href="/upload" className="relative -top-6">
          <div className="w-14 h-14 bg-[#ffe600] rounded-full flex items-center justify-center text-black shadow-[0_0_20px_rgba(255,230,0,0.4)] transition-transform active:scale-95">
             <Plus size={28} strokeWidth={3} />
          </div>
        </Link>
      )}

      {/* Поиск */}
      <Link href="/artists" className={`flex flex-col items-center gap-1 transition-colors ${isActive('/search') ? 'text-white' : 'text-zinc-600'}`}>
         <Search size={24} strokeWidth={2} />
      </Link>

      {/* Профиль */}
      <Link href={user ? "/settings" : "/login"} className={`flex flex-col items-center gap-1 transition-colors ${isActive('/settings') || isActive('/login') ? 'text-white' : 'text-zinc-600'}`}>
        <User size={24} strokeWidth={isActive('/settings') ? 3 : 2} />
      </Link>

    </div>
  )
}