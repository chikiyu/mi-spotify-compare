/**
 * EDUCACIONAL:
 * En Next.js, este archivo se usaría principalmente en Server Components
 * o Server Actions para hacer fetch seguro a la API de Spotify sin exponer
 * el CLIENT_SECRET al navegador.
 * 
 * En esta Fase 1, creamos los stubs (funciones vacías) que implementaremos
 * en la Fase 2 cuando agreguemos NextAuth y el flujo de OAuth.
 */

import { SpotifyUser, TopArtists, TopTracks } from "../types/spotify";

// Cliente API vacío para Fase 1
export const getSpotifyUserProfile = async (accessToken: string): Promise<SpotifyUser | null> => {
  // TODO: Fase 2 - Fetch a https://api.spotify.com/v1/me
  console.log("Fetching profile with token:", accessToken);
  return null;
};

export const getTopTracks = async (accessToken: string, timeRange = "short_term"): Promise<TopTracks | null> => {
  // TODO: Fase 3 - Fetch a https://api.spotify.com/v1/me/top/tracks
  console.log("Fetching top tracks with token:", accessToken, timeRange);
  return null;
};

export const getTopArtists = async (accessToken: string, timeRange = "short_term"): Promise<TopArtists | null> => {
  // TODO: Fase 3 - Fetch a https://api.spotify.com/v1/me/top/artists
  console.log("Fetching top artists with token:", accessToken, timeRange);
  return null;
};
