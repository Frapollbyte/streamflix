import { getBackdropUrl } from '../services/tmdb';
import { useNavigate } from 'react-router-dom';

const HeroBanner = ({ movie }) => {
  const navigate = useNavigate();
  if (!movie) return null;

  const backdropUrl = movie.backdrop_path
    ? getBackdropUrl(movie.backdrop_path)
    : null;

  return (
    <div className="relative h-[500px] md:h-[600px] overflow-hidden">
      {backdropUrl && (
        <div className="absolute inset-0">
          <img
            src={backdropUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

      <div className="absolute inset-0 flex flex-col justify-end pb-24 md:pb-32 px-4 md:px-12 lg:px-24">
        <div className="max-w-2xl">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-4 leading-tight">
            {movie.title}
          </h1>
          <p className="text-sm md:text-base text-text-secondary mb-6 line-clamp-2 md:line-clamp-3 max-w-xl">
            {movie.overview}
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(`/movie/${movie.id}`)}
              className="flex items-center gap-2 px-6 py-2.5 bg-white text-background font-medium rounded-md hover:bg-white/90 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Play
            </button>
            <button
              onClick={() => navigate(`/movie/${movie.id}`)}
              className="flex items-center gap-2 px-6 py-2.5 bg-card/80 border border-border text-text-primary font-medium rounded-md hover:bg-card hover:border-accent transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
