export interface Trailer {
  title: string;
  genre: string;
  actors: string[];
  durationSeconds: number;
  clipCount: number;
  clipSeed: number;
  animationSeed: number;
  transitionSeed: number;
  effectsSeed: number;
}

export interface Movie {
  index: number;
  title: string;
  year: number;
  genre: string;
  actors: string[];
  likes: number;
  reviews: string[];
  trailer: Trailer;
}

export interface MoviesResponse {
  seed: number;
  page: number;
  pageSize: number;
  likesAverage: number;
  reviewsAverage: number;
  locale: string;
  movies: Movie[];
}