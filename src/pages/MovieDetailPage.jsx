import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBackdropUrl, getProfileUrl, getTrailerKey } from '../services/tmdb';
import {
  getMovieDetails,
  getMovieCredits,
  getSimilarMovies,
} from '../services/tmdb';
import { useMyList } from '../context/MyListContext';
import ContentRow from '../components/ContentRow';
import { CastSkeleton, HeroSkeleton } from '../components/Skeleton';

const MovieDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [similar, setSimilar] = useState([]);
  const [trailerKey, setTrailerKey] = useState(null);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isInList, toggleListItem } = useMyList();

  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        setLoading(true);
        const [movieData, creditsData, similarData] = await Promise.all([
          getMovieDetails(id),
          getMovieCredits(id),
          getSimilarMovies(id),
        ]);

        setMovie(movieData);
        setCast(creditsData.cast?.slice(0, 12) || []);
        setSimilar(similarData.results || []);

        const trailer = await getTrailerKey(id);
        setTrailerKey(trailer);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <HeroSkeleton />
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-text-secondary mb-2">Something went wrong</p>
          <button
            onClick={() => navigate(-1)}
            className="text-accent hover:text-accent-hover"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  const backdropUrl = movie.backdrop_path
    ? getBackdropUrl(movie.backdrop_path)
    : null;

  const inList = isInList(movie.id);

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
        {backdropUrl && (
          <img
            src={backdropUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      <div className="relative -mt-64 px-4 md:px-8 lg:px-12 pb-16">
        <div className="max-w-4xl">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-text-secondary hover:text-text-primary mb-4 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back
          </button>

          <h1 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
            {movie.title}
          </h1>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            {movie.release_date && (
              <span className="text-text-secondary">
                {new Date(movie.release_date).getFullYear()}
              </span>
            )}
            {movie.runtime && (
              <>
                <span className="text-text-secondary">·</span>
                <span className="text-text-secondary">
                  {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                </span>
              </>
            )}
            {movie.vote_average > 0 && (
              <>
                <span className="text-text-secondary">·</span>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-text-secondary">
                    {movie.vote_average.toFixed(1)}
                  </span>
                </div>
              </>
            )}
          </div>

          {movie.genres?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="px-3 py-1 bg-card border border-border rounded-md text-sm text-text-primary"
                >
                  {genre.name}
                </span>
              ))}
            </div>
          )}

          <div className="flex gap-3 mb-6">
            {trailerKey && (
              <button
                type="button"
                onClick={() => setIsTrailerOpen(true)}
                className="flex items-center gap-2 px-6 py-2.5 bg-white text-background font-medium rounded-md hover:bg-white/90 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Trailer
              </button>
            )}
            <button
              onClick={() => toggleListItem(movie)}
              className={`flex items-center gap-2 px-6 py-2.5 border rounded-md font-medium transition-colors ${
                inList
                  ? 'bg-accent border-accent text-white'
                  : 'bg-card border-border text-text-primary hover:bg-accent hover:border-accent'
              }`}
            >
              <svg
                className="w-5 h-5"
                fill={inList ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              {inList ? 'In My List' : 'Add to List'}
            </button>
          </div>

          {trailerKey && isTrailerOpen && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
              onClick={() => setIsTrailerOpen(false)}
            >
              <div
                className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden bg-black"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setIsTrailerOpen(false)}
                  className="absolute right-4 top-4 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-black/90"
                >
                  <span className="sr-only">Close trailer</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <iframe
                  src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                  title="Movie Trailer"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>
          )}

          <p className="text-text-primary text-base md:text-lg leading-relaxed mb-8 max-w-3xl">
            {movie.overview}
          </p>
        </div>

        {cast.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-text-primary mb-4">Cast</h2>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
              {cast.map((person) => (
                <div
                  key={person.id}
                  className="flex-shrink-0 flex flex-col items-center"
                >
                  <div className="w-20 h-20 rounded-full overflow-hidden bg-card border-2 border-border mb-2">
                    {person.profile_path ? (
                      <img
                        src={getProfileUrl(person.profile_path)}
                        alt={person.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-text-secondary text-xs">
                        {person.name?.charAt(0)}
                      </div>
                    )}
                  </div>
                  <span className="text-xs text-text-primary text-center max-w-20 truncate">
                    {person.name}
                  </span>
                  <span className="text-xs text-text-secondary text-center max-w-20 truncate">
                    {person.character}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {trailerKey && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-text-primary mb-4">Trailer</h2>
            <div className="aspect-video max-w-3xl rounded-lg overflow-hidden bg-card">
              <iframe
                src={`https://www.youtube.com/embed/${trailerKey}`}
                title="Movie Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        )}

        {similar.length > 0 && (
          <ContentRow title="More Like This" movies={similar} />
        )}
      </div>
    </div>
  );
};

export default MovieDetailPage;
