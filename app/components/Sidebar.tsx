'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
// Импортируем красивые иконки
import { Home, Users, UploadCloud, Settings, LogOut, User, Disc } from 'lucide-react'

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)

  useEffect(() => {
    const getData = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      
      if (user) {
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
        setProfile(profile)
      }
    }
    getData()
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  // Компонент одной кнопки
  const NavItem = ({ href, icon: Icon, label }: { href: string, icon: any, label: string }) => {
    const active = pathname === href
    return (
      <Link 
        href={href} 
        className={`group flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ease-out border border-transparent
          ${active 
            ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.1)]' // Активный: Белый фон, черный текст (Стиль Linear/Big UI)
            : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50 hover:border-zinc-800'
          }
        `}
      >
        {/* Иконка */}
        <Icon size={22} className={`transition-transform duration-300 group-hover:scale-110 ${active ? 'stroke-[2.5px]' : 'stroke-2'}`} />
        {/* Текст */}
        <span className="font-bold text-[15px] tracking-wide">{label}</span>
      </Link>
    )
  }

  return (
    <div className="w-80 bg-black border-r border-zinc-900 h-screen flex-col p-6 hidden md:flex sticky top-0 z-40">
      
      {/* Логотип */}
      <div className="mb-10 px-2 mt-2">
        <h1 className="text-3xl font-black tracking-tighter text-white">
          DROP<span className="text-[#ffe600]">CULT</span>
        </h1>
      </div>

      <nav className="flex flex-col gap-8 flex-1">
        
        {/* Блок 1 */}
        <div>
          <p className="text-xs font-bold text-zinc-600 uppercase tracking-widest px-4 mb-3">Menu</p>
          <div className="flex flex-col gap-1">
            <NavItem href="/" label="Главная" icon={Home} />
            <NavItem href="/artists" label="Артисты" icon={Users} />
          </div>
        </div>

        {/* Блок 2 */}
        {user && (
          <div className="animate-in fade-in slide-in-from-left-4 duration-500">
            <p className="text-xs font-bold text-zinc-600 uppercase tracking-widest px-4 mb-3">Collection</p>
            <div className="flex flex-col gap-1">
              <NavItem href="/upload" label="Загрузить" icon={UploadCloud} />
              <NavItem href="/settings" label="Настройки" icon={Settings} />
            </div>
          </div>
        )}
      </nav>

      {/* Профиль внизу */}
      <div className="pt-6 border-t border-zinc-900">
        {user ? (
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 transition cursor-default group">
            <div className="w-10 h-10 rounded-full bg-zinc-800 overflow-hidden">
               <img src={profile?.avatar_url || ''} className="w-full h-full object-cover" alt="" />
            </div>
            
            <div className="flex-1 overflow-hidden">
              <p className="text-white text-sm font-bold truncate">{profile?.username || 'User'}</p>
              <p className="text-zinc-500 text-xs truncate">Pro Account</p>
            </div>

            <button onClick={handleLogout} className="text-zinc-500 hover:text-white transition">
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <Link 
            href="/login" 
            className="w-full bg-[#ffe600] text-black font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-white transition-all hover:scale-[1.02] shadow-[0_0_20px_rgba(255,230,0,0.1)]"
          >
            <User size={18} />
            Войти
          </Link>
        )}
      </div>
    </div>
  )
}