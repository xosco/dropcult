'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function SettingsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  
  // Храним данные текущего пользователя
  const [user, setUser] = useState<any>(null)
  const [username, setUsername] = useState<string>('')
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)

  // 1. При загрузке определяем, КТО сейчас на сайте
  useEffect(() => {
    const getData = async () => {
      // Получаем юзера из сессии браузера
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        // Если никто не вошел — выкидываем на главную
        router.push('/login')
        return
      }
      
      setUser(user)

      // Получаем данные этого юзера из базы
      const { data: profile } = await supabase
        .from('profiles')
        .select('username, avatar_url')
        .eq('id', user.id)
        .single()

      if (profile) {
        setUsername(profile.username)
        setAvatarUrl(profile.avatar_url)
      }
      setLoading(false)
    }
    getData()
  }, [router])

  // 2. Логика загрузки
  const handleUpload = async (event: any) => {
    try {
      setUploading(true)
      
      if (!event.target.files || event.target.files.length === 0) {
        throw new Error('Файл не выбран')
      }

      const file = event.target.files[0]
      const fileExt = file.name.split('.').pop()
      
      // ВАЖНО: Добавляем время в название файла, чтобы он был уникальным
      // Например: user123-169875432.png
      const fileName = `${user.id}-${Date.now()}.${fileExt}`

      // А. Загружаем в папку avatars
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file)

      if (uploadError) throw uploadError

      // Б. Получаем ссылку
      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName)

      // В. Обновляем профиль в базе данных
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', user.id) // Обновляем ТОЛЬКО того, кто сейчас залогинен

      if (updateError) throw updateError

      // Г. Обновляем интерфейс
      setAvatarUrl(publicUrl)
      alert(`Аватарка для @${username} успешно обновлена!`)

    } catch (error: any) {
      alert('Ошибка: ' + error.message)
    } finally {
      setUploading(false)
    }
  }

  if (loading) return <div className="min-h-screen bg-black text-white p-10">Определяем пользователя...</div>

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-4">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 p-8 rounded-2xl text-center">
        
        {/* Показываем, чей это аккаунт */}
        <p className="text-zinc-500 text-sm mb-2">Вы вошли как:</p>
        <h1 className="text-3xl font-bold text-white mb-8">@{username}</h1>

        <div className="relative w-40 h-40 mx-auto mb-8">
          <img 
            src={avatarUrl || 'https://via.placeholder.com/150/333/fff?text=No+Img'} 
            alt="Avatar" 
            className="w-full h-full rounded-full object-cover border-4 border-zinc-700 shadow-xl"
          />
        </div>

        <label className="block w-full cursor-pointer bg-white text-black font-bold py-3 px-4 rounded-full hover:bg-gray-200 transition mb-4">
          {uploading ? 'Загрузка...' : 'Сменить аватарку'}
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleUpload} 
            disabled={uploading}
            className="hidden" 
          />
        </label>
        
        <button 
          onClick={() => router.push(`/${username}`)}
          className="text-zinc-400 hover:text-white text-sm"
        >
          Вернуться в профиль
        </button>

      </div>
    </div>
  )
}