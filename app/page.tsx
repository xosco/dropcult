import Link from 'next/link'
import { ArrowRight, Play, Mic2 } from 'lucide-react'

export default function Home() {
  return (
    <div className="absolute inset-0 h-screen w-full flex flex-col items-center justify-center text-white overflow-hidden bg-black font-sans">
      
      {/* --- ВИДЕО ФОН --- */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline // <--- ОБЯЗАТЕЛЬНО ДЛЯ АЙФОНОВ
          className="w-full h-full object-cover opacity-50 scale-105"
        >
          <source src="/bg.mp4" type="video/mp4" />
        </video>
        {/* Градиенты */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/60"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl px-6 flex flex-col items-center text-center">
        
        {/* Бейдж */}
        <div className="mb-6 md:mb-8 animate-in fade-in slide-in-from-top-8 duration-1000">
          <div className="px-4 py-1.5 md:px-5 md:py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center gap-2 shadow-2xl">
            <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#ffe600] animate-pulse"></span>
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-white/80">Platform v2.0</span>
          </div>
        </div>

        {/* Заголовок */}
        <h1 className="text-6xl md:text-[10rem] leading-none font-black tracking-tighter mb-6 md:mb-8 drop-shadow-2xl animate-in fade-in zoom-in duration-1000 delay-100 selection:bg-[#ffe600] selection:text-black">
          DROP<span className="text-[#ffe600]">CULT</span>
        </h1>
        
        {/* Текст */}
        <p className="text-lg md:text-3xl text-zinc-300 mb-10 md:mb-14 font-medium max-w-3xl leading-snug animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300 px-4">
          Платформа новой школы. <br/>
          <span className="text-zinc-500 text-base md:text-2xl">Загружай бесплатно. Слушай без рекламы.</span>
        </p>

        {/* Кнопки */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full md:w-auto px-4 md:px-0 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
          
          <Link 
            href="/artists" 
            className="group relative px-8 py-5 md:px-10 md:py-6 bg-white text-black font-bold rounded-full text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(255,255,255,0.3)]"
          >
            <Play size={20} fill="black" />
            <span>Начать слушать</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link 
            href="/login" 
            className="group px-8 py-5 md:px-10 md:py-6 bg-white/5 backdrop-blur-xl border border-white/10 text-white font-bold rounded-full text-lg flex items-center justify-center gap-3 transition-all hover:bg-[#ffe600] hover:border-[#ffe600] hover:text-black hover:scale-105"
          >
            <Mic2 size={20} />
            <span>Я Артист</span>
          </Link>

        </div>
      </div>
    </div>
  )
}