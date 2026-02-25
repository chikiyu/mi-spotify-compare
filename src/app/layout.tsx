/**
 * EDUCACIONAL: Root Layout
 * En Next.js App Router, layout.tsx envuelve a todas las páginas hijas.
 * Es el lugar ideal para poner Providers (Themes, Auth), Navbar global y Footer.
 * 
 * NOTA: Como estamos en un entorno Vite para este prototipo, simulamos 
 * este comportamiento exportando un componente Layout que usaremos en React Router.
 */

import React from "react";
import { Github } from "lucide-react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#121212] text-zinc-50 font-sans selection:bg-[#1DB954] selection:text-black flex flex-col">
      {/* Navbar Simple */}
      <header className="border-b border-zinc-800/50 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-8 h-8 rounded-full bg-[#1DB954] flex items-center justify-center">
              <span className="text-black text-sm">VS</span>
            </div>
            <span>Spotify<span className="text-zinc-400 font-light">Compare</span></span>
          </div>
          <nav>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {children}
      </main>

      {/* Footer Simple */}
      <footer className="border-t border-zinc-800/50 py-8 text-center text-sm text-zinc-500">
        <p>Construido para aprender Next.js 14+ y App Router.</p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <span className="px-2 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs">Vercel Ready</span>
          <span className="px-2 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs">Server Components</span>
        </div>
      </footer>
    </div>
  );
}
