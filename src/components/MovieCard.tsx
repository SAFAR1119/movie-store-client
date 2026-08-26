import type { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
  onMovieSelect: (movie: Movie) => void;
}

function MovieCard({
  movie,
  onMovieSelect,
}: MovieCardProps) {
  return (
    <article className="movie-card">
      <div className="movie-number">
        #{movie.index}
      </div>

      <div className="movie-icon">
        🎬
      </div>

      <h3>{movie.title}</h3>

      <div className="movie-meta">
        <span>{movie.year}</span>
        <span>{movie.genre}</span>
      </div>

      <p>
        <strong>Actors</strong>
      </p>

      <p className="actors">
        {movie.actors.join(", ")}
      </p>

      <div className="movie-stats">
        <span>❤️ {movie.likes}</span>
        <span>
          💬 {movie.reviews.length}
        </span>
      </div>

      <button
        className="details-button full"
        onClick={() => onMovieSelect(movie)}
      >
        View Details
      </button>
    </article>
  );
}

export default MovieCard;