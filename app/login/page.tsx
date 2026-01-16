'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Вход по Magic Link
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${location.origin}/setup`, 
      }
    })

    if (error) {
      alert('Ошибка: ' + error.message)
    } else {
      setSent(true)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#000000] text-white p-4 relative overflow-hidden">
      
      {/* Декоративное пятно на фоне (как свет прожектора) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ffe600] rounded-full blur-[150px] opacity-5 pointer-events-none"></div>

      <div className="w-full max-w-[400px] bg-[#181818] p-8 md:p-12 rounded-[32px] shadow-2xl z-10 relative border border-[#222]">
        
        {/* Логотип */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-block">
             <h1 className="text-4xl font-black tracking-tighter">
               DROP<span className="text-[#ffe600]">CULT</span>
             </h1>
          </Link>
          <p className="text-zinc-500 text-sm mt-2 font-medium">Вход в аккаунт</p>
        </div>

        {sent ? (
          // Состояние успеха (Письмо отправлено)
          <div className="text-center animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-[#2a2a2a] rounded-full flex items-center justify-center mx-auto mb-6 text-[#ffe600]">
               <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Письмо отправлено!</h3>
            <p className="text-zinc-400 text-sm mb-6">
              Мы отправили волшебную ссылку на <span className="text-white font-bold">{email}</span>. <br/>
              Нажмите на неё, чтобы войти.
            </p>
            <button 
              onClick={() => setSent(false)}
              className="text-zinc-500 hover:text-white text-sm underline"
            >
              Ввести другую почту
            </button>
          </div>
        ) : (
          // Форма входа
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Email</label>
              <div className="relative group">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-4 rounded-2xl bg-[#222] text-white border-2 border-transparent focus:border-[#ffe600] focus:bg-[#2a2a2a] outline-none transition font-medium placeholder:text-zinc-600"
                  placeholder="dropcult@music.ru"
                  required
                />
                {/* Иконка почты внутри инпута */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 pointer-events-none group-focus-within:text-[#ffe600] transition">
                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
                </div>
              </div>
            </div>

            <button 
              disabled={loading}
              className="mt-4 w-full bg-[#ffe600] hover:bg-[#e6cf00] active:scale-[0.98] text-black font-bold text-lg p-4 rounded-2xl transition shadow-[0_0_20px_rgba(255,230,0,0.1)] hover:shadow-[0_0_30px_rgba(255,230,0,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-black" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Загрузка...
                </span>
              ) : (
                'Далее'
              )}
            </button>

            <p className="text-center text-xs text-zinc-600 mt-4 leading-relaxed">
              Нажимая «Далее», вы принимаете <Link href="#" className="hover:text-zinc-400 underline">условия сервиса</Link> и даете согласие на обработку персональных данных.
            </p>
          </form>
        )}
      </div>

      <div className="absolute bottom-6 text-zinc-700 text-xs">
        &copy; 2026 DropCult ID
      </div>

    </div>
  )
}