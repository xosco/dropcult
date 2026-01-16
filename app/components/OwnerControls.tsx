'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default function OwnerControls({ artistId }: { artistId: string }) {
  const [isOwner, setIsOwner] = useState(false)

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user && user.id === artistId) {
        setIsOwner(true)
      }
    }
    checkUser()
  }, [artistId])

  if (!isOwner) return null

  return (
    <div className="flex gap-3">
      {/* Кнопка Настройки (Серая, как в референсе) */}
      <Link 
        href="/settings" 
        className="h-12 px-6 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full font-bold transition backdrop-blur-md border border-white/5"
      >
        ⚙ Настройки
      </Link>
      
      {/* Кнопка Загрузить (Желтая/Акцентная) */}
      <Link 
        href="/upload" 
        className="h-12 px-6 flex items-center justify-center bg-[#ffe600] hover:bg-[#e6cf00] text-black rounded-full font-bold transition shadow-[0_0_20px_rgba(255,230,0,0.3)]"
      >
        + Трек
      </Link>
    </div>
  )
}