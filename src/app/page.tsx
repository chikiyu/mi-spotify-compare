/**
 * EDUCACIONAL: Server vs Client Components
 * En Next.js, los componentes en app/ son Server Components por defecto.
 * Esto significa que se renderizan en el servidor, enviando menos JS al cliente.
 * Si necesitamos interactividad (onClick, useState), agregamos "use client" arriba.
 * 
 * Esta landing page es estática, por lo que sería un Server Component perfecto.
 */

import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { ArrowRight, BarChart3, Users, Zap } from "lucide-react";
import { Link } from "react-router-dom"; // En Next.js usaríamos next/link

export default function LandingPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1DB954]/20 via-[#121212] to-[#121212]">
      
      {/* Hero Section */}
      <div className="max-w-3xl mx-auto text-center space-y-8 mb-20">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter">
          Descubre tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1DB954] to-emerald-300">ADN Musical</span>
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Compara tus artistas, géneros y canciones más escuchadas con tus amigos. 
          Descubre qué tan compatibles son musicalmente.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link to="/login">
            <Button variant="spotify" size="lg" className="h-12 px-8 text-base shadow-[0_0_30px_-5px_rgba(29,185,84,0.4)]">
              Conectar Spotify <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
          <Button variant="outline" size="lg" className="h-12 px-8 text-base bg-transparent border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white">
            Ver Demo
          </Button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full">
        <Card className="bg-zinc-900/50 border-zinc-800/50">
          <CardHeader>
            <BarChart3 className="w-10 h-10 text-[#1DB954] mb-2" />
            <CardTitle className="text-xl">Estadísticas Detalladas</CardTitle>
          </CardHeader>
          <CardContent className="text-zinc-400">
            Analiza tu Top 50 de canciones y artistas a corto, mediano y largo plazo.
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/50 border-zinc-800/50">
          <CardHeader>
            <Users className="w-10 h-10 text-[#1DB954] mb-2" />
            <CardTitle className="text-xl">Match Musical</CardTitle>
          </CardHeader>
          <CardContent className="text-zinc-400">
            Genera un porcentaje de compatibilidad basado en géneros y artistas en común.
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/50 border-zinc-800/50">
          <CardHeader>
            <Zap className="w-10 h-10 text-[#1DB954] mb-2" />
            <CardTitle className="text-xl">Rápido y Seguro</CardTitle>
          </CardHeader>
          <CardContent className="text-zinc-400">
            Usamos Server Components para procesar datos de forma segura sin exponer tokens.
          </CardContent>
        </Card>
      </div>

      {/* Demo Preview (Skeleton/Placeholder) */}
      <div className="mt-24 w-full max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold">Así se ve una comparación</h2>
          <p className="text-zinc-500">Ejemplo de interfaz (Fase 4)</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 opacity-70 pointer-events-none">
          <Card className="border-[#1DB954]/30 bg-black/40">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-zinc-800 animate-pulse" />
                <div>
                  <div className="h-4 w-24 bg-zinc-800 rounded animate-pulse mb-2" />
                  <div className="h-3 w-16 bg-zinc-800 rounded animate-pulse" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mt-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-zinc-800 animate-pulse" />
                    <div className="flex-1">
                      <div className="h-3 w-3/4 bg-zinc-800 rounded animate-pulse mb-1" />
                      <div className="h-2 w-1/2 bg-zinc-800 rounded animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="border-blue-500/30 bg-black/40">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-zinc-800 animate-pulse" />
                <div>
                  <div className="h-4 w-24 bg-zinc-800 rounded animate-pulse mb-2" />
                  <div className="h-3 w-16 bg-zinc-800 rounded animate-pulse" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mt-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-zinc-800 animate-pulse" />
                    <div className="flex-1">
                      <div className="h-3 w-3/4 bg-zinc-800 rounded animate-pulse mb-1" />
                      <div className="h-2 w-1/2 bg-zinc-800 rounded animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
