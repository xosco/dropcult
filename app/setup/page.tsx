'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function SetupPage() {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const getUser = async () => {
      // 1. Кто текущий юзер?
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return router.push('/') // Не залогинен -> на выход
      
      setUser(user)

      // 2. А может у него уже есть профиль?
      const { data: profile } = await supabase
        .from('profiles')
        .select('username')
        .eq('id', user.id)
        .single()
      
      // Если профиль есть, сразу кидаем на его страницу
      if (profile) router.push(`/${profile.username}`)
    }
    getUser()
  }, [router])

  const createProfile = async () => {
    if (!user) return
    if (username.length < 3) return alert('Минимум 3 символа')
    
    setLoading(true)

    // Пробуем создать запись в таблице profiles
    const { error } = await supabase
      .from('profiles')
      .insert({
        id: user.id,
        username: username,
        full_name: 'New Artist', // Пока заглушка
      })

    if (error) {
      if (error.code === '23505') alert('Этот ник уже занят!')
      else alert(error.message)
    } else {
      // Успех!
      router.push(`/${username}`)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-4">
      <div className="w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Выбери никнейм</h2>
        <p className="text-zinc-500 mb-6 text-sm">Твой адрес будет: dropcult.com/{username || '...'}</p>
        
        <input 
          type="text" 
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))} 
          className="w-full p-4 text-xl bg-zinc-900 border border-zinc-800 rounded mb-4 outline-none focus:border-blue-500"
        />
        
        <button 
          onClick={createProfile}
          disabled={loading}
          className="w-full bg-blue-600 p-4 rounded font-bold hover:bg-blue-500"
        >
          {loading ? 'Создаем...' : 'Создать профиль'}
        </button>
      </div>
    </div>
  )
}