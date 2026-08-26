import { useState } from "react";
import { getMovies } from "./services/movieApi";
import type { Movie } from "./types/movie";

import MovieTable from "./components/MovieTable";
import MovieGallery from "./components/MovieGallery";
import MovieDetails from "./components/MovieDetails";

import "./App.css";

type ViewMode = "table" | "gallery";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] =
    useState<Movie | null>(null);

  const [viewMode, setViewMode] =
    useState<ViewMode>("gallery");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [seed, setSeed] =
    useState(123456789);

  const [page, setPage] =
    useState(1);

  const [pageSize, setPageSize] =
    useState(20);

  const [likesAverage, setLikesAverage] =
    useState(5);

  const [reviewsAverage, setReviewsAverage] =
    useState(3);

  const [locale, setLocale] =
    useState("en-US");

  const loadMovies = async (requestedPage = page) => {
  try {
    setLoading(true);
    setError("");

    const response = await getMovies({
      seed,
      page: requestedPage,
      pageSize,
      likesAverage,
      reviewsAverage,
      locale,
    });

    setMovies(response.movies);

    setPage(requestedPage);
  } catch (error) {
    console.error(error);

    setError(
      "Unable to load movies. Please check that the API is running."
    );
  } finally {
    setLoading(false);
  }
};
 const nextPage = () => {
  const next = page + 1;

  loadMovies(next);
};

const previousPage = () => {
  if (page === 1) {
    return;
  }

  const previous = page - 1;

  loadMovies(previous);
};

  return (
    <div className="app">

      {/* HEADER */}

      <header className="header">
        <div className="header-content">

          <div>
            <h1>🎬 Movie Store</h1>

            <p>
              Deterministic Movie Generator
            </p>
          </div>

        </div>
      </header>


      <main className="container">

        {/* CONTROLS */}

        <section className="controls">

          <div className="control">
            <label>Seed</label>

            <input
              type="number"
              value={seed}
              onChange={(event) =>
                setSeed(
                  Number(event.target.value)
                )
              }
            />
          </div>


          <div className="control">
            <label>Page</label>

            <input
              type="number"
              min="1"
              value={page}
              onChange={(event) =>
                setPage(
                  Math.max(
                    1,
                    Number(
                      event.target.value
                    )
                  )
                )
              }
            />
          </div>


          <div className="control">
            <label>Page Size</label>

            <input
              type="number"
              min="1"
              max="100"
              value={pageSize}
              onChange={(event) =>
                setPageSize(
                  Math.min(
                    100,
                    Math.max(
                      1,
                      Number(
                        event.target.value
                      )
                    )
                  )
                )
              }
            />
          </div>


          <div className="control">
            <label>Likes Average</label>

            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={likesAverage}
              onChange={(event) =>
                setLikesAverage(
                  Number(
                    event.target.value
                  )
                )
              }
            />
          </div>


          <div className="control">
            <label>Reviews Average</label>

            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={reviewsAverage}
              onChange={(event) =>
                setReviewsAverage(
                  Number(
                    event.target.value
                  )
                )
              }
            />
          </div>


          <div className="control">
            <label>Locale</label>

            <select
              value={locale}
              onChange={(event) =>
                setLocale(
                  event.target.value
                )
              }
            >
              <option value="en-US">
                English (US)
              </option>

              <option value="de-DE">
                German (Germany)
              </option>
            </select>
          </div>


          <button
            className="generate-button"
            onClick={() => loadMovies()}
            disabled={loading}
          >
            {loading
              ? "Generating..."
              : "Generate Movies"}
          </button>

        </section>


        {/* VIEW CONTROLS */}

        <section className="view-controls">

          <div>
            <h2>Movies</h2>

            <p>
              Page {page}
            </p>
          </div>


          <div className="view-buttons">

            <button
              className={
                viewMode === "table"
                  ? "view-button active"
                  : "view-button"
              }
              onClick={() =>
                setViewMode("table")
              }
            >
              ☷ Table
            </button>


            <button
              className={
                viewMode === "gallery"
                  ? "view-button active"
                  : "view-button"
              }
              onClick={() =>
                setViewMode("gallery")
              }
            >
              ▦ Gallery
            </button>

          </div>

        </section>


        {/* ERROR */}

        {error && (
          <div className="error">
            {error}
          </div>
        )}


        {/* LOADING */}

        {loading && (
          <div className="loading">
            Generating movies...
          </div>
        )}


        {/* RESULTS */}

        {!loading &&
          movies.length > 0 && (
            <>
              {viewMode === "table" ? (
                <MovieTable
                  movies={movies}
                  onMovieSelect={
                    setSelectedMovie
                  }
                />
              ) : (
                <MovieGallery
                  movies={movies}
                  onMovieSelect={
                    setSelectedMovie
                  }
                />
              )}


              {/* PAGINATION */}

              <div className="pagination">

                <button
                  onClick={previousPage}
                  disabled={page === 1}
                >
                  ← Previous
                </button>

                <span>
                  Page {page}
                </span>

                <button
                  onClick={nextPage}
                  disabled={loading}
                >
                  Next →
                </button>

              </div>
            </>
          )}


        {!loading &&
          movies.length === 0 &&
          !error && (
            <div className="empty">
              <div className="empty-icon">
                🎬
              </div>

              <h2>
                No movies loaded
              </h2>

              <p>
                Configure the options above
                and click Generate Movies.
              </p>
            </div>
          )}

      </main>


      {/* DETAILS MODAL */}

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() =>
            setSelectedMovie(null)
          }
        />
      )}

    </div>
  );
}

export default App;