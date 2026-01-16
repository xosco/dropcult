'use client'
import { usePlayerStore } from '@/lib/store'
import TrackDuration from './TrackDuration'

type Track = {
  id: any;
  title: string;
  audio_url: string;
  image_url: string | null;
  artist_id: any;
}

export default function TrackList({ tracks, artistName, artistAvatar }: { tracks: Track[], artistName: string, artistAvatar: string }) {
  const { setActiveTrack, activeTrack, isPlaying, togglePlay } = usePlayerStore()

  const handlePlay = (track: Track) => {
    const coverImage = track.image_url || artistAvatar
    if (activeTrack?.id === track.id) {
      togglePlay()
    } else {
      setActiveTrack({
        id: track.id,
        title: track.title,
        artist: artistName,
        audio_url: track.audio_url,
        image_url: coverImage
      })
    }
  }

  return (
    <div className="flex flex-col gap-1">
      {tracks.map((track, index) => {
        const isCurrent = activeTrack?.id === track.id
        const isCurrentPlaying = isCurrent && isPlaying
        const displayImage = track.image_url || artistAvatar

        return (
          <div 
            key={track.id} 
            onClick={() => handlePlay(track)}
            className={`
              group flex items-center gap-4 p-3 rounded-xl transition-all duration-200 cursor-pointer border border-transparent
              ${isCurrent 
                ? 'bg-[#ffe600]/10 border-[#ffe600]/20' // Активный трек
                : 'hover:bg-[#ffffff0d] hover:scale-[1.01] hover:shadow-lg' // Обычный трек при наведении
              }
            `}
          >
            {/* Номер / Иконка */}
            <div className="w-8 text-center text-sm flex justify-center">
               {isCurrentPlaying ? (
                 <div className="flex gap-[2px] items-end h-4">
                    <span className="w-1 bg-[#ffe600] h-full animate-[bounce_1s_infinite]"></span>
                    <span className="w-1 bg-[#ffe600] h-2/3 animate-[bounce_1.2s_infinite]"></span>
                    <span className="w-1 bg-[#ffe600] h-1/3 animate-[bounce_0.8s_infinite]"></span>
                 </div>
               ) : (
                 <>
                   <span className={`text-zinc-500 font-mono text-sm font-bold ${isCurrent ? 'text-[#ffe600]' : 'group-hover:hidden'}`}>
                      {index + 1}
                   </span>
                   <span className={`hidden text-white ${isCurrent ? '' : 'group-hover:block'}`}>
                     <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                   </span>
                 </>
               )}
            </div>

            {/* Картинка */}
            <div className="w-11 h-11 bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0 relative shadow-sm group-hover:shadow-md transition">
               <img src={displayImage} className="w-full h-full object-cover" alt="" />
               {/* Затемнение если играет */}
               {isCurrent && <div className="absolute inset-0 bg-black/40 flex items-center justify-center"></div>}
            </div>

            {/* Текст */}
            <div className="flex-1 overflow-hidden">
               <p className={`font-bold truncate text-[15px] ${isCurrent ? 'text-[#ffe600]' : 'text-white'}`}>
                 {track.title}
               </p>
               <p className="text-zinc-500 text-xs truncate group-hover:text-zinc-300 transition font-medium">
                  {artistName}
               </p>
            </div>

            {/* Длительность */}
            <TrackDuration url={track.audio_url} />
            
          </div>
        )
      })}
    </div>
  )
}