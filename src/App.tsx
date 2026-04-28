import { ArrowRight, ArrowRightLeft, BookOpen, Heart, Mail, Volume2 } from "lucide-react";

const APPS = [
  {
    id: "braille-conversion",
    title: "Konversi Braille",
    description: "Ubah teks Latin & Arab ke Braille.",
    url: "https://braillemate-gamma.vercel.app/",
    icon: ArrowRightLeft,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
  },
  {
    id: "braille-learning",
    title: "Braille Mate",
    description: "Belajar & hafalkan huruf Braille.",
    url: "https://braillemate-learning.vercel.app/",
    icon: BookOpen,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  {
    id: "audio-reader",
    title: "Audio Reader",
    description: "Pembaca otomatis naskah (TTS).",
    url: "https://audio-reader-omega.vercel.app/",
    icon: Volume2,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans sm:flex sm:items-center sm:justify-center sm:p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-sm mx-auto relative z-10 flex flex-col min-h-screen sm:min-h-0 sm:border sm:border-white/10 sm:rounded-[2.5rem] sm:bg-slate-950/80 sm:backdrop-blur-2xl sm:shadow-2xl overflow-hidden pb-8 sm:pb-0">
        
        {/* Glow Effects (inside container) */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40 z-0">
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-amber-500 rounded-full blur-[80px]"></div>
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-600 rounded-full blur-[80px]"></div>
        </div>

        <div className="relative z-10 flex flex-col h-full">
          {/* Main Header */}
          <header className="text-center pt-10 pb-6 px-4">
            <div className="w-16 h-16 mx-auto bg-gradient-to-tr from-amber-500 to-amber-200 rounded-2xl shadow-lg flex items-center justify-center mb-5 transform rotate-3">
              <BookOpen className="w-8 h-8 text-slate-900 -rotate-3" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white mb-2">
              Reinata Apps
            </h1>
            <p className="text-sm text-slate-400 px-4 leading-relaxed">
              Aplikasi pendukung untuk kemandirian belajar harian.
            </p>
          </header>

          {/* App List */}
          <main className="flex-1 space-y-3 px-4 mt-2">
            {APPS.map((app) => (
              <a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 bg-white/5 border border-white/5 hover:bg-white/10 active:bg-white/10 active:scale-[0.98] rounded-2xl transition-all duration-200 group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${app.bg} ${app.color}`}>
                  <app.icon className="w-6 h-6" />
                </div>
                <div className="ml-4 flex-1">
                  <h2 className="text-base font-semibold text-white group-hover:text-amber-400 transition-colors">
                    {app.title}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {app.description}
                  </p>
                </div>
                <div className="shrink-0 w-8 h-8 flex items-center justify-center text-slate-600 group-hover:text-amber-400 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </a>
            ))}
          </main>

          {/* Footer Blocks */}
          <footer className="mt-8 pt-6 border-t border-white/10 px-4 mb-4 sm:mb-6">
            <div className="flex flex-col space-y-3">
              
              {/* Payment Info */}
              <div className="bg-white/5 rounded-2xl p-4 border border-white/5 flex flex-col justify-center">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Heart className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-semibold text-slate-300">Dukung Aplikasi</span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <div className="text-sm text-slate-400">BCA <span className="text-xs">a/n Remisha</span></div>
                  <div className="text-base font-mono font-bold text-white tracking-wide">123455xxxx</div>
                </div>
              </div>

              {/* Contact */}
              <a 
                href="mailto:abcxxxxx@gmail.com" 
                className="bg-white/5 border border-white/5 rounded-2xl p-4 flex items-center justify-center gap-2 text-sm font-medium text-slate-400 hover:text-amber-400 active:bg-white/10 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Kendala & Saran: <span className="text-white">abcxxxxx@gmail.com</span></span>
              </a>

            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
