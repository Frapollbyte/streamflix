import { useState, useEffect } from 'react';
import HeroBanner from '../components/HeroBanner';
import ContentRow from '../components/ContentRow';
import { HeroSkeleton } from '../components/Skeleton';
import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  getMoviesByGenre,
  getGenres,
} from '../services/tmdb';

const HomePage = () => {
  const [heroMovie, setHeroMovie] = useState(null);
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [comedyMovies, setComedyMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        const [
          trendingData,
          popularData,
          topRatedData,
          upcomingData,
          genresData,
        ] = await Promise.all([
          getTrendingMovies(),
          getPopularMovies(),
          getTopRatedMovies(),
          getUpcomingMovies(),
          getGenres(),
        ]);

        const trendingResults = trendingData.results || [];
        setHeroMovie(trendingResults[0] || null);
        setTrending(trendingResults);
        setPopular(popularData.results || []);
        setTopRated(topRatedData.results || []);
        setUpcoming(upcomingData.results || []);

        const actionGenre = genresData.genres?.find((g) => g.name === 'Action');
        const comedyGenre = genresData.genres?.find((g) => g.name === 'Comedy');

        if (actionGenre) {
          const actionData = await getMoviesByGenre(actionGenre.id);
          setActionMovies(actionData.results || []);
        }

        if (comedyGenre) {
          const comedyData = await getMoviesByGenre(comedyGenre.id);
          setComedyMovies(comedyData.results || []);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-text-secondary mb-2">Something went wrong</p>
          <p className="text-text-secondary text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {loading ? <HeroSkeleton /> : <HeroBanner movie={heroMovie} />}

      <div className="-mt-16 relative z-10 pb-16">
        <ContentRow title="Trending Now" movies={trending} loading={loading} />
        <ContentRow title="Popular Movies" movies={popular} loading={loading} />
        <ContentRow title="Top Rated" movies={topRated} loading={loading} />
        <ContentRow title="Coming Soon" movies={upcoming} loading={loading} />
        <ContentRow title="Action Movies" movies={actionMovies} loading={loading} />
        <ContentRow title="Comedy" movies={comedyMovies} loading={loading} />
      </div>
    </div>
  );
};

export default HomePage;
