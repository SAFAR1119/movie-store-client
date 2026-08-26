import type { Movie } from "../types/movie";
import MovieCard from "./MovieCard";

interface MovieGalleryProps {
  movies: Movie[];
  onMovieSelect: (movie: Movie) => void;
}

function MovieGallery({
  movies,
  onMovieSelect,
}: MovieGalleryProps) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.index}
          movie={movie}
          onMovieSelect={onMovieSelect}
        />
      ))}
    </div>
  );
}

export default MovieGallery;