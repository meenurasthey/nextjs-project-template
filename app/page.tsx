"use client";

import Link from "next/link";
import { Palette, Sparkles, Wand2, Heart, ArrowRight, Github, Moon, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#faf9ff] text-slate-800 selection:bg-purple-100">
      
      {/* --- Artistic Background Elements --- */}
      
      {/* Soft Purple Light Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-200/40 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-lavender-200/40 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 pointer-events-none animate-pulse delay-1000" />
      

      {/* --- Main Content --- */}
      
      <main className="relative z-10 w-full max-w-5xl px-8 py-20 flex flex-col items-center text-center animate-page-reveal">
        
        {/* Template Badge */}
        <div className="group inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-purple-100 text-purple-600 text-sm font-medium mb-12 animate-fade-in shadow-[0_4px_15px_rgba(167,139,250,0.15)] hover:shadow-[0_4px_20px_rgba(167,139,250,0.3)] transition-all cursor-default">
          <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          <span>Next.js Project Template</span>
        </div>

        {/* Hero Section */}
        <section className="space-y-10 max-w-3xl">
          <h1 className="text-5xl md:text-8xl font-serif font-bold tracking-tight text-slate-900 leading-[1.1] animate-slide-up">
            Welcome to{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-br from-purple-500 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent drop-shadow-[0_5px_15px_rgba(167,139,250,0.4)]">
                Meenu's
              </span>
              {/* Artistic Scribble */}
              <svg className="absolute -bottom-4 left-0 w-full opacity-60" height="15" viewBox="0 0 300 15" preserveAspectRatio="none">
                <path d="M5 10C50 2 150 15 295 5" stroke="url(#purple-grad)" strokeWidth="4" strokeLinecap="round" fill="none" />
                <defs>
                  <linearGradient id="purple-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#a78bfa" />
                    <stop offset="100%" stopColor="#f472b6" />
                  </linearGradient>
                </defs>
              </svg>
            </span>{" "}
            Next.js Template
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-500 font-light leading-relaxed max-w-2xl mx-auto animate-slide-up-delayed">
            A clean, modern, and artistic starting point for your next web application. 
            Built with <span className="text-purple-500 font-medium">Next.js 15, React 19, and Tailwind CSS</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-12 animate-slide-up-more-delayed">
            <Link
              href="#"
              className="group relative inline-flex items-center gap-3 px-12 py-5 bg-purple-600 text-white font-semibold rounded-[2rem] transition-all duration-500 hover:bg-purple-500 hover:scale-105 hover:shadow-[0_20px_40px_-10px_rgba(147,51,234,0.5)] active:scale-95 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              Start Building
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            
            <Link
              href="https://github.com/meenurasthey"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-12 py-5 bg-white text-purple-600 font-semibold rounded-[2rem] border-2 border-purple-50 transition-all duration-300 hover:border-purple-200 hover:bg-purple-50/20 shadow-[0_10px_20px_rgba(167,139,250,0.05)]"
            >
              <Github className="w-5 h-5" />
              Explore Code
            </Link>
          </div>
        </section>

        {/* Artistic Feature Showcase */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full mt-32 animate-fade-in-delayed">
          
          <div className="relative p-10 rounded-[3rem] bg-white border border-purple-50 shadow-[0_20px_50px_rgba(167,139,250,0.1)] hover:shadow-[0_30px_60px_rgba(167,139,250,0.2)] transition-all duration-500 group -rotate-1 hover:rotate-0">
            <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-inner">
              <Palette className="w-8 h-8 text-purple-500" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-slate-800 mb-4">Modern Stack</h3>
            <p className="text-slate-500 leading-relaxed font-light">
              Built with the latest Next.js features, including App Router, Server Components, and TypeScript.
            </p>
            <div className="absolute top-4 right-6 text-purple-200 group-hover:text-purple-400 transition-colors">
              <Star className="w-6 h-6 fill-current" />
            </div>
          </div>

          <div className="relative p-10 rounded-[3rem] bg-white border border-purple-50 shadow-[0_20px_50px_rgba(167,139,250,0.1)] hover:shadow-[0_30px_60px_rgba(167,139,250,0.2)] transition-all duration-500 group translate-y-4 hover:translate-y-0">
            <div className="w-16 h-16 rounded-2xl bg-fuchsia-100 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-inner">
              <Sparkles className="w-8 h-8 text-fuchsia-500" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-slate-800 mb-4">Responsive UI</h3>
            <p className="text-slate-500 leading-relaxed font-light">
              Fully optimized for all screen sizes, ensuring a seamless experience from mobile to desktop.
            </p>
            <div className="absolute top-4 right-6 text-fuchsia-200 group-hover:text-fuchsia-400 transition-colors">
              <Heart className="w-6 h-6 fill-current" />
            </div>
          </div>

          <div className="relative p-10 rounded-[3rem] bg-white border border-purple-50 shadow-[0_20px_50px_rgba(167,139,250,0.1)] hover:shadow-[0_30px_60px_rgba(167,139,250,0.2)] transition-all duration-500 group rotate-1 hover:rotate-0">
            <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-inner">
              <Moon className="w-8 h-8 text-indigo-500" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-slate-800 mb-4">Artistic Aesthetic</h3>
            <p className="text-slate-500 leading-relaxed font-light">
              Features a unique, hand-drawn Boho background that gives your site a premium, human touch.
            </p>
            <div className="absolute top-4 right-6 text-indigo-200 group-hover:text-indigo-400 transition-colors">
              <Sparkles className="w-6 h-6 fill-current" />
            </div>
          </div>

        </section>

        {/* Floating Decorative Icons */}
        <div className="mt-32 flex gap-10 opacity-20 pointer-events-none">
          <Heart className="w-8 h-8 text-purple-400 animate-bounce" />
          <Star className="w-8 h-8 text-fuchsia-400 animate-pulse delay-200" />
          <Heart className="w-8 h-8 text-indigo-400 animate-float" />
        </div>

      </main>

      {/* Artistic Footer */}
      <footer className="w-full py-12 text-center mt-auto border-t border-purple-50/50">
        <p className="text-slate-400 text-sm font-light tracking-widest uppercase mb-2">
          &copy; {new Date().getFullYear()} Meenu's Creative Studio
        </p>
        <div className="flex justify-center gap-4">
          <div className="w-2 h-2 rounded-full bg-purple-200" />
          <div className="w-2 h-2 rounded-full bg-fuchsia-200" />
          <div className="w-2 h-2 rounded-full bg-indigo-200" />
        </div>
      </footer>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@200..800&display=swap');

        :root {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .font-serif {
          font-family: 'Cormorant Garamond', serif;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-30px) rotate(3deg); }
        }
        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 12s ease-in-out infinite reverse;
        }

        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          opacity: 0;
          animation: slide-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-slide-up-delayed {
          opacity: 0;
          animation: slide-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
        }
        .animate-slide-up-more-delayed {
          opacity: 0;
          animation: slide-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.6s forwards;
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          opacity: 0;
          animation: fade-in 2s ease-out forwards;
        }
        .animate-fade-in-delayed {
          opacity: 0;
          animation: fade-in 2s ease-out 1s forwards;
        }

        @keyframes page-reveal {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-page-reveal {
          animation: page-reveal 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
