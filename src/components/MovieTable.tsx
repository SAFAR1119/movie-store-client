import type { Movie } from "../types/movie";

interface MovieTableProps {
  movies: Movie[];
  onMovieSelect: (movie: Movie) => void;
}

function MovieTable({
  movies,
  onMovieSelect,
}: MovieTableProps) {
  return (
    <div className="table-wrapper">
      <table className="movie-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Year</th>
            <th>Genre</th>
            <th>Actors</th>
            <th>Likes</th>
            <th>Reviews</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {movies.map((movie) => (
            <tr key={movie.index}>
              <td>{movie.index}</td>

              <td className="movie-title">
                {movie.title}
              </td>

              <td>{movie.year}</td>

              <td>{movie.genre}</td>

              <td>
                {movie.actors.join(", ")}
              </td>

              <td>❤️ {movie.likes}</td>

              <td>{movie.reviews.length}</td>

              <td>
                <button
                  className="details-button"
                  onClick={() => onMovieSelect(movie)}
                >
                  Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MovieTable;