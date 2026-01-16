'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function UploadPage() {
  const router = useRouter()
  const [uploading, setUploading] = useState(false)
  const [user, setUser] = useState<any>(null)
  
  // Поля формы
  const [title, setTitle] = useState('')
  const [mp3File, setMp3File] = useState<File | null>(null)
  const [coverFile, setCoverFile] = useState<File | null>(null)
  
  // Предпросмотр картинки
  const [coverPreview, setCoverPreview] = useState<string | null>(null)

  useEffect(() => {
    // Проверка авторизации
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) router.push('/login')
      setUser(user)
    })
  }, [router])

  // Обработчик выбора картинки (делаем превью)
  const handleCoverSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setCoverFile(file)
      setCoverPreview(URL.createObjectURL(file)) // Создаем временную ссылку для показа
    }
  }

  const handleUpload = async () => {
    if (!mp3File || !title) return alert('Нужно выбрать MP3 файл и название!')
    
    try {
      setUploading(true)

      // 1. Получаем данные профиля (нам нужна аватарка как запасной вариант)
      const { data: profile } = await supabase
        .from('profiles')
        .select('username, avatar_url')
        .eq('id', user.id)
        .single()

      if (!profile) throw new Error('Профиль не найден')

      // 2. Загружаем MP3
      const mp3Ext = mp3File.name.split('.').pop()
      const mp3Name = `${user.id}/${Date.now()}.${mp3Ext}`
      
      const { error: mp3Error } = await supabase.storage
        .from('music')
        .upload(mp3Name, mp3File)
      if (mp3Error) throw mp3Error

      const { data: { publicUrl: audioUrl } } = supabase.storage
        .from('music')
        .getPublicUrl(mp3Name)


      // 3. Загружаем Обложку (ЕСЛИ ВЫБРАНА)
      let finalImageUrl = profile.avatar_url // По умолчанию берем аватарку

      if (coverFile) {
        const imgExt = coverFile.name.split('.').pop()
        const imgName = `${user.id}/${Date.now()}-cover.${imgExt}`

        const { error: imgError } = await supabase.storage
          .from('covers') // Загружаем в новую папку covers
          .upload(imgName, coverFile)
        
        if (imgError) throw imgError

        const { data: { publicUrl: coverUrl } } = supabase.storage
          .from('covers')
          .getPublicUrl(imgName)
        
        finalImageUrl = coverUrl
      }

      // 4. Сохраняем в базу данных
      const { error: dbError } = await supabase
        .from('tracks')
        .insert({
          title: title,
          artist_id: user.id,
          audio_url: audioUrl,
          image_url: finalImageUrl // Ссылка на обложку
        })

      if (dbError) throw dbError

      // Успех
      alert('Трек опубликован!')
      router.push(`/${profile.username}`)

    } catch (error: any) {
      alert('Ошибка: ' + error.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#121212] text-white p-4">
      <div className="w-full max-w-2xl bg-[#181818] p-8 rounded-2xl border border-zinc-800 shadow-2xl">
        <h1 className="text-3xl font-black mb-8">Загрузить новый релиз</h1>
        
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* СЛЕВА: Выбор обложки */}
          <div className="w-full md:w-64 flex flex-col gap-2">
            <p className="text-zinc-400 text-sm font-bold uppercase">Обложка</p>
            <label className="aspect-square bg-zinc-900 border-2 border-dashed border-zinc-700 rounded-xl flex items-center justify-center cursor-pointer hover:border-white hover:bg-zinc-800 transition relative overflow-hidden group">
              
              {coverPreview ? (
                <img src={coverPreview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center text-zinc-500 group-hover:text-white">
                  <span className="text-4xl block mb-2">📷</span>
                  <span className="text-xs">Нажми, чтобы выбрать</span>
                </div>
              )}

              {/* Input скрыт */}
              <input type="file" accept="image/*" onChange={handleCoverSelect} className="hidden" />
              
              {/* Оверлей при наведении, если картинка уже есть */}
              {coverPreview && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <span className="text-sm font-bold">Изменить</span>
                </div>
              )}
            </label>
          </div>


          {/* СПРАВА: Данные трека */}
          <div className="flex-1 flex flex-col gap-6">
            
            {/* Название */}
            <div>
              <p className="text-zinc-400 text-sm font-bold uppercase mb-2">Название трека</p>
              <input 
                type="text" 
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 p-4 rounded-lg text-white focus:outline-none focus:border-[#ffe600] font-bold text-lg"
                placeholder="Например: Midnight City"
              />
            </div>

            {/* MP3 Файл */}
            <div>
              <p className="text-zinc-400 text-sm font-bold uppercase mb-2">Аудио файл (MP3)</p>
              <label className="block w-full cursor-pointer bg-zinc-900 border border-zinc-700 p-4 rounded-lg hover:bg-zinc-800 transition">
                <span className={`text-sm ${mp3File ? 'text-[#ffe600] font-bold' : 'text-zinc-500'}`}>
                  {mp3File ? `Выбран файл: ${mp3File.name}` : '🎵 Выберите MP3 файл...'}
                </span>
                <input type="file" accept="audio/mpeg" onChange={e => setMp3File(e.target.files?.[0] || null)} className="hidden" />
              </label>
            </div>

            {/* Кнопка отправки */}
            <button 
              onClick={handleUpload}
              disabled={uploading}
              className="mt-auto w-full bg-[#ffe600] hover:bg-[#e6cf00] text-black font-black py-4 rounded-full transition shadow-lg transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? 'ЗАГРУЗКА...' : 'ОПУБЛИКОВАТЬ'}
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}