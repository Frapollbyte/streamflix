import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const TopNav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!location.pathname.startsWith('/search')) {
      setSearchQuery('');
      setSearchOpen(false);
    }
  }, [location]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/95 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="px-4 md:px-8 lg:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <svg className="w-8 h-8 text-accent" viewBox="0 0 32 32" fill="currentColor">
              <path d="M4 4h24v24H4V4zm2 2v20h20V6H6zm2 2h16v16H8V8z"/>
              <path d="M10 12h4v8h-4v-8zm8 0h4v8h-4v-8z"/>
            </svg>
            <span className="text-xl font-bold text-text-primary hidden sm:block">StreamFlix</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/'
                  ? 'text-text-primary'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Home
            </Link>
            <Link
              to="/browse/movies"
              className={`text-sm font-medium transition-colors ${
                location.pathname.startsWith('/browse')
                  ? 'text-text-primary'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Movies
            </Link>
            <Link
              to="/browse/tv"
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/browse/tv'
                  ? 'text-text-primary'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              TV Shows
            </Link>
            <Link
              to="/my-list"
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/my-list'
                  ? 'text-text-primary'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              My List
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex items-center">
            <div
              className={`flex items-center transition-all duration-300 overflow-hidden ${
                searchOpen ? 'w-64 md:w-80' : 'w-8'
              }`}
            >
              {searchOpen && (
                <form onSubmit={handleSearchSubmit} className="w-full">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search movies..."
                    className="w-full bg-card/80 border border-border rounded-md px-3 py-1.5 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-1 focus:ring-accent"
                    autoFocus
                  />
                </form>
              )}
            </div>
            <button
              onClick={() => {
                setSearchOpen(!searchOpen);
                if (searchOpen && searchQuery.trim()) {
                  navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                }
              }}
              className="ml-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </div>

          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center cursor-pointer hover:bg-accent-hover transition-colors">
            <span className="text-sm font-medium text-white">U</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default TopNav;
