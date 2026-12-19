export interface Show {
  id: number;
  name: string;
  language: string | null;
  genres: string[];
  rating: {
    average: number | null;
  } | null;
  runtime: number | null;
  status: string | null;
  image: {
    medium: string;
    original: string;
  } | null;
  summary: string | null;
  premiered: string | null;
  officialSite: string | null;
  url: string;
}

export interface Episode {
  id: number;
  name: string;
  season: number;
  number: number | null;
  runtime: number | null;
  airdate: string | null;
  summary: string | null;
  image: {
    medium: string;
    original: string;
  } | null;
}

export interface SearchResult {
  score: number;
  show: Show;
}
