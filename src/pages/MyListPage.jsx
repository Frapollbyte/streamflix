import { useNavigate } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { useMyList } from '../context/MyListContext';

const MyListPage = () => {
  const { myList } = useMyList();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="px-4 md:px-8 lg:px-12 py-6">
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-6">
          My List
        </h1>

        {myList.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-text-secondary mb-2">Your list is empty</p>
            <button
              onClick={() => navigate('/')}
              className="text-accent hover:text-accent-hover"
            >
              Browse movies
            </button>
          </div>
        ) : (
          <>
            <p className="text-text-secondary text-sm mb-4">
              {myList.length} movie{myList.length !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {myList.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MyListPage;
