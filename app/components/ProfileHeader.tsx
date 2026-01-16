'use client'
import { useEffect } from 'react'
import { FastAverageColor } from 'fast-average-color'
import OwnerControls from './OwnerControls'
import { usePlayerStore } from '@/lib/store'

interface ProfileHeaderProps {
  profile: any
  avatarUrl: string
  tracks: any[]
}

export default function ProfileHeader({ profile, avatarUrl, tracks }: ProfileHeaderProps) {
  const { setActiveTrack, activeTrack, isPlaying, togglePlay, setThemeColor, themeColor } = usePlayerStore()

  useEffect(() => {
    const fac = new FastAverageColor()
    
    fac.getColorAsync(avatarUrl, { algorithm: 'dominant' })
      .then((color) => {
        // --- ЗАЩИТА ОТ БЕЛОГО ЦВЕТА ---
        if (color.isLight) {
          // Если картинка светлая, ставим стильный темно-серый цвет
          setThemeColor('#2a2a2a')
        } else {
          // Если темная - берем как есть
          setThemeColor(color.hex)
        }
      })
      .catch(() => {
        // Если ошибка - ставим дефолтный темный
        setThemeColor('#121212') 
      })
  }, [avatarUrl, setThemeColor])

  const handleBigPlay = () => {
    if (!tracks || tracks.length === 0) return
    const firstTrack = tracks[0]
    const coverImage = firstTrack.image_url || avatarUrl
    if (activeTrack?.id === firstTrack.id) { togglePlay() } 
    else {
      setActiveTrack({
        id: firstTrack.id,
        title: firstTrack.title,
        artist: profile.username,
        audio_url: firstTrack.audio_url,
        image_url: coverImage
      })
    }
  }

  const isFirstTrackPlaying = activeTrack?.id === tracks?.[0]?.id && isPlaying

  return (
    <div 
      className="relative pt-10 md:pt-24 pb-8 md:pb-12 px-4 md:px-8 transition-colors duration-700 ease-in-out"
      style={{ 
        // Градиент тоже используем "безопасный" (themeColor уже проверен)
        background: `linear-gradient(to bottom, ${themeColor} 0%, #0a0a0a 100%)` 
      }}
    >
      <div className="flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-8 max-w-7xl mx-auto text-center md:text-left">
        
        {/* Аватар */}
        <div className="relative flex-shrink-0">
           <img 
            src={avatarUrl} 
            crossOrigin="anonymous" 
            alt={profile.username}
            className="w-40 h-40 md:w-60 md:h-60 rounded-full object-cover shadow-[0_20px_40px_-10px_rgba(0,0,0,0.6)] bg-[#121212]"
          />
        </div>

        {/* Инфо */}
        <div className="flex-1 mb-2 w-full">
          <p className="hidden md:block text-sm font-bold uppercase tracking-widest text-white/80 mb-2">Исполнитель</p>
          
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4 md:mb-6 drop-shadow-lg text-white break-words">
            {profile.username}
          </h1>
          
          <p className="text-white/80 mb-6 text-sm flex justify-center md:justify-start gap-2">
            <span className="bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
              {tracks.length} релизов
            </span>
          </p>

          <div className="flex items-center justify-center md:justify-start gap-4">
            <button 
              onClick={handleBigPlay}
              className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition shadow-xl"
            >
              {isFirstTrackPlaying ? (
                 <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
              ) : (
                 <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6 ml-1"><path d="M8 5v14l11-7z" /></svg>
              )}
            </button>
            <OwnerControls artistId={profile.id} />
          </div>
        </div>
      </div>
    </div>
  )
}