'use client'
import { useRef, useEffect, useState } from 'react'
import { usePlayerStore } from '@/lib/store'
import { FastAverageColor } from 'fast-average-color'
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, VolumeX, Maximize2 } from 'lucide-react'

export default function FixedPlayer() {
  const { activeTrack, isPlaying, togglePlay, setIsPlaying, themeColor, isLooping, toggleLoop } = usePlayerStore()
  const audioRef = useRef<HTMLAudioElement>(null)
  
  // Локальный цвет плеера
  const [playerColor, setPlayerColor] = useState(themeColor)
  
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)

  // --- УМНЫЙ ЦВЕТ ---
  useEffect(() => {
    if (activeTrack?.image_url) {
      const fac = new FastAverageColor()
      fac.getColorAsync(activeTrack.image_url, { algorithm: 'dominant' })
        .then(color => {
          // Если цвет слишком светлый (белый/желтый) -> ставим темный фон
          if (color.isLight) {
            setPlayerColor('#181818') 
          } else {
            setPlayerColor(color.hex)
          }
        })
        .catch(() => setPlayerColor('#121212'))
    } else {
      setPlayerColor(themeColor || '#121212')
    }
  }, [activeTrack, themeColor])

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
      className="fixed bottom-16 md:bottom-0 left-0 right-0 h-[64px] md:h-[90px] px-4 md:px-8 z-50 flex items-center justify-between shadow-[0_-10px_40px_rgba(0,0,0,0.5)] transition-colors duration-700 select-none backdrop-blur-md"
      style={{ 
        backgroundColor: playerColor, 
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }}
    >
      <audio 
        ref={audioRef} 
        src={activeTrack.audio_url} 
        onTimeUpdate={onTimeUpdate} 
        onEnded={() => setIsPlaying(false)} 
        autoPlay 
        crossOrigin="anonymous" 
        loop={isLooping} // <--- ЗАЦИКЛИВАНИЕ
      />

      {/* --- ЛЕВАЯ ЧАСТЬ: Инфо --- */}
      <div className="flex items-center gap-3 w-full max-w-[60%] md:w-[30%] min-w-0 pr-2">
        {/* Обложка */}
        <div className="w-10 h-10 md:w-16 md:h-16 rounded md:rounded-lg overflow-hidden shadow-lg relative flex-shrink-0 group cursor-pointer">
          <img src={activeTrack.image_url || ''} alt="cover" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
             <Maximize2 size={20} className="text-white" />
          </div>
        </div>
        
        {/* Текст */}
        <div className="overflow-hidden flex-1">
          <h4 className="text-white font-bold text-xs md:text-base truncate cursor-pointer hover:underline decoration-white/50">
            {activeTrack.title}
          </h4>
          <p className="text-white/60 text-[10px] md:text-sm truncate cursor-pointer hover:text-white hover:underline decoration-white/50">
            {activeTrack.artist}
          </p>
        </div>
      </div>

      {/* --- ЦЕНТР: Управление --- */}
      <div className="flex items-center justify-end md:justify-center gap-4 md:gap-8 flex-shrink-0 md:flex-1">
        
        {/* Кнопки (Shuffle, Back) - скрыты на телефоне */}
        <button className="hidden md:block text-white/40 hover:text-white transition hover:scale-110">
           <Shuffle size={20} />
        </button>
        <button className="hidden md:block text-white/70 hover:text-white transition hover:scale-110 active:scale-95">
           <SkipBack size={24} fill="currentColor" />
        </button>
        
        {/* PLAY / PAUSE */}
        <button 
          onClick={togglePlay} 
          className="w-10 h-10 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center hover:scale-105 transition shadow-lg text-black active:scale-95"
        >
          {isPlaying ? (
            <Pause size={18} fill="black" className="md:w-6 md:h-6" />
          ) : (
             <Play size={18} fill="black" className="ml-1 md:w-6 md:h-6" />
          )}
        </button>

        {/* Кнопки (Forward) - скрыты на телефоне */}
        <button className="hidden md:block text-white/70 hover:text-white transition hover:scale-110 active:scale-95">
           <SkipForward size={24} fill="currentColor" />
        </button>
        
        {/* ПОВТОР (Показываем и на ПК, и на Телефоне, если влезает, но лучше скрыть на очень маленьких) */}
        <button 
          onClick={toggleLoop}
          className={`hidden md:block transition hover:scale-110 ${isLooping ? 'text-[#ffe600]' : 'text-white/40 hover:text-white'}`}
        >
           <Repeat size={20} />
           {isLooping && <div className="h-1 w-1 bg-[#ffe600] rounded-full mx-auto mt-1"></div>}
        </button>
      </div>

      {/* --- ПРАВАЯ ЧАСТЬ: Громкость (Только ПК) --- */}
      <div className="hidden md:flex items-center justify-end w-[30%] gap-4">
         <div className="flex items-center gap-3 w-32 group">
            <button 
              onClick={() => {
                const newVol = volume === 0 ? 1 : 0;
                setVolume(newVol);
                if (audioRef.current) audioRef.current.volume = newVol;
              }}
              className="text-white/60 hover:text-white transition"
            >
              {volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
            <div className="relative w-full h-1 bg-white/20 rounded-full cursor-pointer group/vol">
               <input 
                 type="range" min={0} max={1} step={0.01} 
                 value={volume} onChange={handleVolume} 
                 className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
               />
               <div className="h-full bg-white rounded-full transition-all group-hover/vol:bg-[#ffe600]" style={{ width: `${volume * 100}%` }}></div>
            </div>
         </div>
      </div>

      {/* --- ПРОГРЕСС БАР --- */}
      <div className="absolute top-0 left-0 right-0 h-[2px] md:h-[3px] bg-white/10 group cursor-pointer hover:h-[5px] transition-all">
         <input type="range" min={0} max={duration || 100} value={currentTime} onChange={handleSeek} className="absolute inset-0 w-full h-4 -top-2 opacity-0 cursor-pointer z-20"/>
         <div className="h-full bg-white relative transition-all duration-100 ease-linear shadow-[0_0_10px_rgba(255,255,255,0.5)] group-hover:bg-[#ffe600]" style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}></div>
      </div>
    </div>
  )
}