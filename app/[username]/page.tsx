import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import TrackList from '@/app/components/TrackList'
import ProfileHeader from '@/app/components/ProfileHeader'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;

  const { data: profile } = await supabase.from('profiles').select('*').eq('username', username).single()
  if (!profile) return notFound()

  // Получаем треки
  const { data: tracks } = await supabase.from('tracks').select('*').eq('artist_id', profile.id).order('created_at', { ascending: false })

  const avatarImage = profile.avatar_url 
    ? `${profile.avatar_url}?refresh=${Date.now()}` 
    : 'https://via.placeholder.com/300/111111/FFFFFF/?text=Artist';

  const latestRelease = tracks && tracks.length > 0 ? tracks[0] : null;

  return (
    <div className="min-h-screen bg-[#121212] text-white font-sans">
      
      {/* 
         Передаем 'tracks' в шапку, чтобы кнопка Play работала 
      */}
      <ProfileHeader 
        profile={profile} 
        avatarUrl={avatarImage} 
        tracks={tracks || []} 
      />

      <div className="max-w-7xl mx-auto px-8 pb-20 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Список */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Популярные треки</h2>
            {tracks && tracks.length > 0 ? (
              <TrackList tracks={tracks} artistName={profile.username} artistAvatar={avatarImage} />
            ) : (
              <div className="text-zinc-500 py-10 border-t border-zinc-800">Пока нет релизов.</div>
            )}
          </div>

          {/* Релиз */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Недавний релиз</h2>
            {latestRelease ? (
              <div className="bg-[#181818] p-4 rounded-lg hover:bg-[#282828] transition cursor-pointer group">
                <div className="aspect-square bg-zinc-800 rounded-md mb-4 overflow-hidden relative shadow-lg">
                   <img src={avatarImage} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" alt="" />
                </div>
                <h3 className="text-lg font-bold truncate">{latestRelease.title}</h3>
                <p className="text-gray-500 text-sm">Сингл • 2024</p>
              </div>
            ) : (
              <div className="bg-[#181818] rounded-lg h-40 flex items-center justify-center text-zinc-500 text-sm">Пусто</div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}