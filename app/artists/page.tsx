import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { Play } from 'lucide-react'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function ArtistsPage() {
  const { data: profiles } = await supabase.from('profiles').select('*').order('username', { ascending: true })

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-12">
      <div className="flex items-center justify-between mb-12">
         <h1 className="text-4xl md:text-6xl font-black tracking-tight">Каталог</h1>
         <div className="text-zinc-500 text-sm font-mono border border-zinc-800 px-3 py-1 rounded-full">
            {profiles?.length} ARTISTS
         </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        
        {profiles && profiles.map((profile) => (
          <Link 
            key={profile.id} 
            href={`/${profile.username}`}
            className="group relative bg-[#121212] border border-zinc-900 rounded-[32px] p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-zinc-700 hover:bg-[#181818] hover:-translate-y-2"
          >
            {/* Аватарка */}
            <div className="relative w-32 h-32 md:w-40 md:h-40 mb-6 rounded-full overflow-hidden shadow-2xl bg-zinc-800">
              <img 
                src={profile.avatar_url || ''} 
                alt={profile.username}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />
              
              {/* Оверлей с иконкой */}
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                 <Play size={32} fill="white" className="text-white drop-shadow-lg" />
              </div>
            </div>
            
            <h2 className="font-bold text-xl text-white truncate w-full mb-1">
              {profile.username}
            </h2>
            <p className="text-xs font-bold text-zinc-600 uppercase tracking-widest group-hover:text-[#ffe600] transition-colors">
              Artist
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}