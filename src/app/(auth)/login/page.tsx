/**
 * EDUCACIONAL: Route Groups
 * La carpeta (auth) entre paréntesis es un "Route Group" en Next.js.
 * Sirve para organizar archivos sin afectar la URL. 
 * La ruta de esta página será simplemente /login, no /(auth)/login.
 */

import { LoginForm } from "../../../components/spotify/login-form";

export default function LoginPage() {
  return (
    <div className="flex-1 flex items-center justify-center p-4 bg-[url('https://picsum.photos/seed/spotify/1920/1080?blur=10')] bg-cover bg-center relative">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative z-10 w-full">
        <LoginForm />
      </div>
    </div>
  );
}
