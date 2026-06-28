const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

export const getPosterUrl = (path) => getImageUrl(path, 'w500');
export const getBackdropUrl = (path) => getImageUrl(path, 'original');
export const getProfileUrl = (path) => getImageUrl(path, 'w185');

const fetchFromTMDB = async (endpoint, params = {}) => {
  const searchParams = new URLSearchParams({
    api_key: API_KEY,
    ...params,
  });

  const response = await fetch(`${BASE_URL}${endpoint}?${searchParams}`);

  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status}`);
  }

  return response.json();
};

export const getTrendingMovies = (timeWindow = 'week') =>
  fetchFromTMDB(`/trending/movie/${timeWindow}`);

export const getPopularMovies = (page = 1) =>
  fetchFromTMDB('/movie/popular', { page });

export const getTopRatedMovies = (page = 1) =>
  fetchFromTMDB('/movie/top_rated', { page });

export const getUpcomingMovies = (page = 1) =>
  fetchFromTMDB('/movie/upcoming', { page });

export const getMoviesByGenre = (genreId, page = 1) =>
  fetchFromTMDB('/discover/movie', { with_genres: genreId, page });

export const searchMovies = (query, page = 1) =>
  fetchFromTMDB('/search/movie', { query, page });

export const getMovieDetails = (movieId) =>
  fetchFromTMDB(`/movie/${movieId}`);

export const getMovieCredits = (movieId) =>
  fetchFromTMDB(`/movie/${movieId}/credits`);

export const getMovieVideos = (movieId) =>
  fetchFromTMDB(`/movie/${movieId}/videos`);

export const getSimilarMovies = (movieId) =>
  fetchFromTMDB(`/movie/${movieId}/similar`);

export const getGenres = () =>
  fetchFromTMDB('/genre/movie/list');

export const getTrailerKey = async (movieId) => {
  const data = await getMovieVideos(movieId);
  const trailer = data.results?.find(
    (video) => video.type === 'Trailer' && video.site === 'YouTube'
  );
  return trailer?.key || null;
};
