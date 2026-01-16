'use client'
import { useState, useEffect, useRef } from 'react'

export default function TrackDuration({ url }: { url: string }) {
  const [duration, setDuration] = useState<string>('--:--')
  const audioRef = useRef<HTMLAudioElement>(null)

  const onLoadedMetadata = () => {
    if (audioRef.current) {
      const seconds = audioRef.current.duration
      if (!isFinite(seconds)) return
      
      const m = Math.floor(seconds / 60)
      const s = Math.floor(seconds % 60)
      setDuration(`${m}:${s < 10 ? '0' : ''}${s}`)
    }
  }

  return (
    <>
      <audio 
        ref={audioRef} 
        src={url} 
        preload="metadata" // Грузим только инфо, не весь файл
        onLoadedMetadata={onLoadedMetadata} 
        className="hidden"
      />
      <span className="text-zinc-500 text-sm font-mono">{duration}</span>
    </>
  )
}