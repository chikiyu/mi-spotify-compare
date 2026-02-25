/**
 * EDUCACIONAL: Adaptación a Vite
 * En un proyecto Next.js real, el App Router maneja las rutas automáticamente
 * basándose en la estructura de carpetas (app/page.tsx -> /, app/login/page.tsx -> /login).
 * 
 * Como estamos en un entorno Vite para este prototipo, usamos react-router-dom
 * para simular exactamente esa misma estructura de rutas.
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import RootLayout from "./app/layout";
import LandingPage from "./app/page";
import LoginPage from "./app/(auth)/login/page";

export default function App() {
  return (
    <BrowserRouter>
      <RootLayout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </RootLayout>
    </BrowserRouter>
  );
}
