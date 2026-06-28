import { getPosterUrl } from '../services/tmdb';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie, onClick }) => {
  const navigate = useNavigate();
  const posterUrl = movie.poster_path
    ? getPosterUrl(movie.poster_path)
    : null;

  const handleClick = () => {
    if (onClick) {
      onClick(movie);
    } else {
      navigate(`/movie/${movie.id}`);
    }
  };

  return (
    <div
      onClick={handleClick}
      className="relative aspect-[2/3] w-32 md:w-40 lg:w-48 flex-shrink-0 rounded-md overflow-hidden cursor-pointer group"
    >
      {posterUrl ? (
        <img
          src={posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full bg-card flex items-center justify-center">
          <span className="text-text-secondary text-xs text-center px-2">
            {movie.title}
          </span>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-background via-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
        <h3 className="text-sm font-medium text-text-primary truncate">
          {movie.title}
        </h3>
        <div className="flex items-center gap-1 mt-1">
          <svg className="w-3 h-3 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-xs text-text-secondary">
            {movie.vote_average?.toFixed(1)}
          </span>
        </div>
      </div>

      <div className="absolute inset-0 ring-1 ring-white/5 rounded-md group-hover:ring-accent/30 transition-colors" />
    </div>
  );
};

export default MovieCard;
