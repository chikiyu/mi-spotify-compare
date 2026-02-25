import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Music } from "lucide-react";

export function LoginForm() {
  return (
    <Card className="w-full max-w-md mx-auto border-zinc-800 bg-black/40 backdrop-blur-xl">
      <CardHeader className="text-center pb-2">
        <div className="mx-auto bg-[#1DB954]/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
          <Music className="w-8 h-8 text-[#1DB954]" />
        </div>
        <CardTitle className="text-2xl font-bold text-white">Conectar con Spotify</CardTitle>
        <CardDescription className="text-zinc-400">
          Inicia sesión para analizar tus gustos musicales y compararlos con tus amigos.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 pt-4">
        <Button 
          variant="spotify" 
          size="lg" 
          className="w-full text-base"
          onClick={() => console.log("Redirigiendo a Spotify OAuth...")}
        >
          Continuar con Spotify
        </Button>
        <p className="text-xs text-center text-zinc-500 mt-4">
          Al continuar, aceptas que Spotify Profile VS acceda a tu información pública y top tracks.
        </p>
      </CardContent>
    </Card>
  );
}
