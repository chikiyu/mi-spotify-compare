export interface SpotifyUser {
  id: string;
  display_name: string;
  images: { url: string; height: number; width: number }[];
  followers: { total: number };
}

export interface SpotifyArtist {
  id: string;
  name: string;
  genres: string[];
  images: { url: string; height: number; width: number }[];
  popularity: number;
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string }[];
  album: {
    name: string;
    images: { url: string; height: number; width: number }[];
  };
  duration_ms: number;
  preview_url: string | null;
}

export interface TopArtists {
  items: SpotifyArtist[];
}

export interface TopTracks {
  items: SpotifyTrack[];
}
