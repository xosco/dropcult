'use client'
import { useRef, useEffect, useState } from 'react'
import { usePlayerStore } from '@/lib/store'

export default function FixedPlayer() {
  const { activeTrack, isPlaying, togglePlay, setIsPlaying, themeColor } = usePlayerStore()
  const audioRef = useRef<HTMLAudioElement>(null)
  
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)

  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) { audioRef.current.play().catch(() => {}) } 
    else { audioRef.current.pause() }
  }, [isPlaying, activeTrack])

  const onTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
      setDuration(audioRef.current.duration || 0)
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value)
    if (audioRef.current) { audioRef.current.currentTime = time; setCurrentTime(time) }
  }

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = Number(e.target.value)
    setVolume(vol)
    if (audioRef.current) { audioRef.current.volume = vol }
  }

  if (!activeTrack) return null

  return (
    <div 
      // ВАЖНОЕ ИЗМЕНЕНИЕ: bottom-16 для мобилок, bottom-0 для десктопа
      className="fixed bottom-16 md:bottom-0 left-0 right-0 h-[60px] md:h-[88px] px-4 md:px-6 z-40 flex items-center justify-between shadow-2xl select-none transition-all duration-500 border-t border-white/10"
      style={{ backgroundColor: themeColor }}
    >
      <audio ref={audioRef} src={activeTrack.audio_url} onTimeUpdate={onTimeUpdate} onEnded={() => setIsPlaying(false)} autoPlay crossOrigin="anonymous" />

      {/* --- ЛЕВАЯ ЧАСТЬ --- */}
      <div className="flex items-center gap-3 w-full md:w-[25%] min-w-0 pr-2">
        {/* Обложка меньше на мобилках */}
        <div className="w-10 h-10 md:w-14 md:h-14 rounded md:rounded-md overflow-hidden shadow-lg relative flex-shrink-0">
          <img src={activeTrack.image_url || ''} alt="cover" className="w-full h-full object-cover" />
        </div>
        <div className="overflow-hidden flex-1">
          <h4 className="text-white font-bold text-xs md:text-sm truncate">{activeTrack.title}</h4>
          <p className="text-white/70 text-[10px] md:text-xs truncate">{activeTrack.artist}</p>
        </div>
      </div>

      {/* --- ЦЕНТР (КНОПКИ) --- */}
      <div className="flex items-center justify-end md:justify-center gap-4 md:gap-6 flex-shrink-0">
        
        {/* Кнопки Назад/Вперед скрываем на телефоне, чтобы не загромождать */}
        <button className="hidden md:block text-white/60 hover:text-white transition"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg></button>
        <button className="hidden md:block text-white/80 hover:text-white transition"><svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg></button>
        
        {/* Play Button */}
        <button onClick={togglePlay} className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center hover:scale-105 transition shadow-lg text-black">
          {isPlaying ? (
            <svg className="w-4 h-4 md:w-5 md:h-5 fill-current" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          ) : (
             <svg className="w-4 h-4 md:w-5 md:h-5 fill-current ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          )}
        </button>

        <button className="hidden md:block text-white/80 hover:text-white transition"><svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg></button>
        <button className="hidden md:block text-white/60 hover:text-white transition"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg></button>
      </div>

      {/* --- ПРАВАЯ ЧАСТЬ (Громкость) - СКРЫТА НА ТЕЛЕФОНЕ --- */}
      <div className="hidden md:flex items-center justify-end w-[25%] min-w-[150px]">
        <div className="flex items-center gap-3 group w-32">
           <button className="text-white/60 group-hover:text-white">
             <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
           </button>
           <div className="relative w-full h-1 bg-black/20 rounded-full cursor-pointer group/vol">
              <input type="range" min={0} max={1} step={0.01} value={volume} onChange={handleVolume} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"/>
              <div className="h-full bg-white/50 group-hover/vol:bg-white rounded-full transition-colors" style={{ width: `${volume * 100}%` }}></div>
           </div>
        </div>
      </div>

      {/* --- ПРОГРЕСС БАР --- */}
      <div className="absolute top-0 left-0 right-0 h-[2px] md:h-[3px] bg-black/20 group cursor-pointer">
         <input type="range" min={0} max={duration || 100} value={currentTime} onChange={handleSeek} className="absolute inset-0 w-full h-4 -top-2 opacity-0 cursor-pointer z-20"/>
         <div className="h-full bg-white/90 relative transition-all duration-100 ease-linear shadow-[0_0_10px_rgba(255,255,255,0.5)]" style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}>
           <div className="absolute right-0 -top-[3px] w-2.5 h-2.5 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity hidden md:block"></div>
         </div>
      </div>
    </div>
  )
}