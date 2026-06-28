import { Routes, Route } from 'react-router-dom';
import TopNav from './components/TopNav';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import MovieDetailPage from './pages/MovieDetailPage';
import MyListPage from './pages/MyListPage';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/movie/:id" element={<MovieDetailPage />} />
        <Route path="/my-list" element={<MyListPage />} />
        <Route path="/browse/movies" element={<HomePage />} />
        <Route path="/browse/tv" element={<HomePage />} />
      </Routes>
    </div>
  );
}

export default App;
