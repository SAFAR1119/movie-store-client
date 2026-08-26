import type { Movie } from "../types/movie";
import MovieTrailer from "./MovieTrailer";

interface MovieDetailsProps {
  movie: Movie;
  onClose: () => void;
}

function MovieDetails({
  movie,
  onClose,
}: MovieDetailsProps) {
  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
    >
      <div
        className="modal"
        onClick={(event) =>
          event.stopPropagation()
        }
      >
        <button
          className="modal-close"
          onClick={onClose}
        >
          ×
        </button>

        <div className="modal-icon">
          🎬
        </div>

        <h2>{movie.title}</h2>

        <div className="detail-row">
          <strong>Movie #:</strong>
          <span>{movie.index}</span>
        </div>

        <div className="detail-row">
          <strong>Year:</strong>
          <span>{movie.year}</span>
        </div>

        <div className="detail-row">
          <strong>Genre:</strong>
          <span>{movie.genre}</span>
        </div>

        <div className="detail-row">
          <strong>Likes:</strong>
          <span>{movie.likes}</span>
        </div>

        <div className="detail-section">

          <h3>Trailer</h3>

          <MovieTrailer movie={movie} />

        </div>

        <div className="detail-row">
          <strong>Reviews:</strong>
          <span>{movie.reviews.length}</span>
        </div>

        <div className="detail-section">
          <h3>Actors</h3>

          <ul>
            {movie.actors.map((actor, index) => (
              <li key={index}>
                {actor}
              </li>
            ))}
          </ul>
        </div>

        <div className="detail-section">
          <h3>Reviews</h3>

          {movie.reviews.length === 0 ? (
            <p>No reviews.</p>
          ) : (
            <ul>
              {movie.reviews.map(
                (review, index) => (
                  <li key={index}>
                    {review}
                  </li>
                )
              )}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;