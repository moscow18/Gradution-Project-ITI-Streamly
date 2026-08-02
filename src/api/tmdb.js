import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const IMG_URL = "https://image.tmdb.org/t/p/w500";
export const BACKDROP_URL = "https://image.tmdb.org/t/p/original";

const tmdb = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: "en-US",
  },
});

// ---------- MOVIES ----------
export const getTrendingMovies = () =>
  tmdb.get("/trending/movie/week").then((res) => res.data.results);

export const getPopularMovies = (page = 1) =>
  tmdb.get("/movie/popular", { params: { page } }).then((res) => res.data.results);

export const getTopRatedMovies = () =>
  tmdb.get("/movie/top_rated").then((res) => res.data.results);

export const getUpcomingMovies = () =>
  tmdb.get("/movie/upcoming").then((res) => res.data.results);

export const getActionMovies = () =>
  tmdb.get("/discover/movie", { params: { with_genres: 28 } }).then((res) => res.data.results);

export const getComedyMovies = () =>
  tmdb.get("/discover/movie", { params: { with_genres: 35 } }).then((res) => res.data.results);

export const getHorrorMovies = () =>
  tmdb.get("/discover/movie", { params: { with_genres: 27 } }).then((res) => res.data.results);

// ---------- TV / SERIES ----------
export const getTrendingSeries = () =>
  tmdb.get("/trending/tv/week").then((res) => res.data.results);

export const getPopularSeries = (page = 1) =>
  tmdb.get("/tv/popular", { params: { page } }).then((res) => res.data.results);

export const getTopRatedSeries = () =>
  tmdb.get("/tv/top_rated").then((res) => res.data.results);

export const getOnTheAirSeries = () =>
  tmdb.get("/tv/on_the_air").then((res) => res.data.results);

// ---------- ANIME (TV + Movie, genre 16 = Animation, origin JP) ----------
export const getAnimeSeries = (page = 1) =>
  tmdb
    .get("/discover/tv", {
      params: {
        with_genres: 16,
        with_origin_country: "JP",
        sort_by: "popularity.desc",
        page,
      },
    })
    .then((res) => res.data.results);

export const getAnimeMovies = (page = 1) =>
  tmdb
    .get("/discover/movie", {
      params: {
        with_genres: 16,
        with_origin_country: "JP",
        sort_by: "popularity.desc",
        page,
      },
    })
    .then((res) => res.data.results);

// ---------- SEARCH ----------
export const searchMulti = (query, page = 1) =>
  tmdb
    .get("/search/multi", { params: { query, page, include_adult: false } })
    .then((res) => res.data.results.filter((r) => r.media_type !== "person"));

// ---------- DETAILS ----------
export const getDetails = (mediaType, id) =>
  tmdb
    .get(`/${mediaType}/${id}`, {
      params: { append_to_response: "videos,credits,similar" },
    })
    .then((res) => res.data);

export default tmdb;
