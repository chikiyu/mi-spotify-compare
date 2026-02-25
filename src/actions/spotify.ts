/**
 * EDUCACIONAL: Server Actions
 * En Next.js 14+, las Server Actions son funciones asíncronas que se ejecutan
 * exclusivamente en el servidor. Permiten mutar datos o manejar formularios
 * sin necesidad de crear una API Route separada (/api/...).
 * 
 * Aquí simularemos la estructura de una Server Action que manejará el callback
 * de autenticación en el futuro.
 */

export async function handleSpotifyAuthCallback(code: string) {
  // TODO: Fase 2 - Intercambiar el 'code' por un access_token y refresh_token
  // usando el SPOTIFY_CLIENT_ID y SPOTIFY_CLIENT_SECRET.
  console.log("Server Action: Handling auth callback for code:", code);
  
  return { success: true, message: "Auth stub" };
}
