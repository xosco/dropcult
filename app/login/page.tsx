'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${location.origin}/setup` }
    })
    if (error) { alert('Ошибка: ' + error.message) } 
    else { setSent(true) }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#000000] text-white p-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ffe600] rounded-full blur-[150px] opacity-5 pointer-events-none"></div>

      <div className="w-full max-w-[400px] bg-[#181818] p-8 rounded-[32px] shadow-2xl z-10 relative border border-[#222]">
        
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
             <h1 className="text-3xl font-black tracking-tighter">DROP<span className="text-[#ffe600]">CULT</span></h1>
          </Link>
        </div>

        {sent ? (
          <div className="text-center animate-in fade-in zoom-in duration-300">
            <div className="w-14 h-14 bg-[#2a2a2a] rounded-full flex items-center justify-center mx-auto mb-4 text-[#ffe600]">
               <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Письмо отправлено!</h3>
            
            {/* ИНСТРУКЦИЯ ДЛЯ МОБИЛОК */}
            <div className="text-left bg-[#ffe600]/10 border border-[#ffe600]/20 p-4 rounded-xl mb-4 text-xs text-zinc-300 leading-relaxed">
              <p className="font-bold text-[#ffe600] mb-1">📱 Для телефонов:</p>
              <p>Если ссылка из письма откроется во встроенном браузере почты — вы не войдете здесь.</p>
              <p className="mt-2 text-white font-medium">Решение: Скопируйте ссылку из письма и вставьте её в этот браузер (Safari/Chrome).</p>
            </div>

            <button onClick={() => setSent(false)} className="text-zinc-500 hover:text-white text-sm underline">Ввести другую почту</button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Email</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-4 rounded-2xl bg-[#222] text-white border-2 border-transparent focus:border-[#ffe600] outline-none transition font-medium"
                placeholder="name@email.com"
                required
              />
            </div>

            <button disabled={loading} className="mt-2 w-full bg-[#ffe600] hover:bg-[#e6cf00] text-black font-bold text-lg p-4 rounded-2xl transition disabled:opacity-50">
              {loading ? 'Загрузка...' : 'Войти'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}