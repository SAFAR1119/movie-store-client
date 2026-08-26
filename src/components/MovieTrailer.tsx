import { useEffect, useMemo, useState } from "react";
import type { Movie } from "../types/movie";

interface MovieTrailerProps {
  movie: Movie;
}

const FPS = 8;
const FRAMES_PER_SCENE = 16;

function MovieTrailer({ movie }: MovieTrailerProps) {
  const [playing, setPlaying] = useState(false);
  const [frame, setFrame] = useState(0);

  const trailer = movie.trailer;

  const clipCount = Math.max(
    1,
    trailer?.clipCount ?? 3
  );

  const totalFrames =
    clipCount * FRAMES_PER_SCENE;

  const seed =
    trailer?.animationSeed ??
    movie.index * 12345;

  const scenes = useMemo(
    () => [
      {
        title: "Opening",
        description: `The story of ${movie.title} begins.`,
      },
      {
        title: "Rising Action",
        description: `${movie.genre} takes an unexpected turn.`,
      },
      {
        title: "Turning Point",
        description: `Everything changes for the main characters.`,
      },
      {
        title: "Final Scene",
        description: `The final moments are approaching.`,
      },
      {
        title: "Coming Soon",
        description: `${movie.title} — coming soon.`,
      },
    ],
    [movie]
  );

  const currentSceneIndex =
    Math.floor(
      frame / FRAMES_PER_SCENE
    ) % scenes.length;

  const currentScene =
    scenes[currentSceneIndex];

  const localFrame =
    frame % FRAMES_PER_SCENE;

  /*
   * Deterministic visual values.
   * The same movie/seed always produces
   * the same visual style.
   */
  const visual = useMemo(() => {
    const value =
      Math.abs(seed) % 360;

    return {
      hue: value,
      hue2: (value + 80) % 360,
      hue3: (value + 180) % 360,
    };
  }, [seed]);

  useEffect(() => {
    if (!playing) {
      return;
    }

    const interval =
      window.setInterval(() => {
        setFrame((current) => {
          if (current >= totalFrames - 1) {
            setPlaying(false);
            return 0;
          }

          return current + 1;
        });
      }, 1000 / FPS);

    return () => {
      window.clearInterval(interval);
    };
  }, [playing, totalFrames]);

  useEffect(() => {
    setFrame(0);
    setPlaying(false);
  }, [movie.index]);

  const progress =
    totalFrames > 1
      ? (frame / (totalFrames - 1)) * 100
      : 0;

  /*
   * Small deterministic movement.
   *
   * We intentionally keep the calculations
   * simple so deployment/browser performance
   * stays low.
   */
  const movementX =
    Math.sin(
      (frame + seed) / 8
    ) * 35;

  const movementY =
    Math.cos(
      (frame + seed) / 10
    ) * 25;

  const scale =
    1 +
    Math.sin(
      (frame + seed) / 12
    ) *
      0.04;

  return (
    <div className="trailer">

      <div
        className="trailer-screen"
        style={{
          background: `
            linear-gradient(
              135deg,
              hsl(${visual.hue}, 45%, 12%),
              hsl(${visual.hue2}, 40%, 18%),
              hsl(${visual.hue3}, 35%, 12%)
            )
          `,
        }}
      >

        {/* Background effects */}

        <div
          className="trailer-orb"
          style={{
            background:
              `hsl(${visual.hue}, 75%, 55%)`,

            transform: `
              translate(
                ${movementX}px,
                ${movementY}px
              )
              scale(${scale})
            `,
          }}
        />

        <div
          className="trailer-orb secondary"
          style={{
            background:
              `hsl(${visual.hue2}, 70%, 55%)`,

            transform: `
              translate(
                ${-movementX}px,
                ${-movementY}px
              )
              scale(${scale})
            `,
          }}
        />

        {/* Main trailer text */}

        <div className="trailer-content">

          <div className="trailer-label">
            OFFICIAL TRAILER
          </div>

          <h3>
            {movie.title}
          </h3>

          <p>
            {currentScene.description}
          </p>

          <span>
            {currentScene.title}
          </span>

        </div>

        {/* Scene number */}

        <div className="trailer-frame">
          Scene {currentSceneIndex + 1} /{" "}
          {Math.min(
            clipCount,
            scenes.length
          )}
        </div>

      </div>


      {/* Controls */}

      <div className="trailer-controls">

        <button
          className="trailer-play"
          onClick={() =>
            setPlaying(
              (current) => !current
            )
          }
        >
          {playing
            ? "❚❚ Pause"
            : "▶ Play"}
        </button>


        <button
          className="trailer-reset"
          onClick={() => {
            setFrame(0);
            setPlaying(false);
          }}
        >
          ↻ Reset
        </button>


        <div className="trailer-progress">

          <div
            className="trailer-progress-bar"
            style={{
              width: `${progress}%`,
            }}
          />

        </div>


        <span className="trailer-fps">
          {FPS} FPS
        </span>

      </div>


      {/* Trailer information */}

      <div className="trailer-info">

        <div>
          <strong>Genre</strong>
          <span>{movie.genre}</span>
        </div>

        <div>
          <strong>Year</strong>
          <span>{movie.year}</span>
        </div>

        <div>
          <strong>Clips</strong>
          <span>{clipCount}</span>
        </div>

        <div>
          <strong>FPS</strong>
          <span>{FPS}</span>
        </div>

      </div>

    </div>
  );
}

export default MovieTrailer;