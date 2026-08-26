import axios from "axios";
import type { MoviesResponse } from "../types/movie";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5086";

export interface MovieQuery {
  seed: number;
  page: number;
  pageSize: number;
  likesAverage: number;
  reviewsAverage: number;
  locale: string;
}

export async function getMovies(
  query: MovieQuery
): Promise<MoviesResponse> {
  const response = await axios.get<MoviesResponse>(
    `${API_URL}/api/movies`,
    {
      params: query,
    }
  );

  return response.data;
}