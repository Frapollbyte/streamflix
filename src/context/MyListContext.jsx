import { createContext, useContext, useState, useEffect } from 'react';

const MyListContext = createContext(null);

const STORAGE_KEY = 'streamflix_my_list';

export const MyListProvider = ({ children }) => {
  const [myList, setMyList] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(myList));
  }, [myList]);

  const addToList = (movie) => {
    setMyList((prev) => {
      if (prev.some((m) => m.id === movie.id)) return prev;
      return [...prev, movie];
    });
  };

  const removeFromList = (movieId) => {
    setMyList((prev) => prev.filter((m) => m.id !== movieId));
  };

  const isInList = (movieId) => {
    return myList.some((m) => m.id === movieId);
  };

  const toggleListItem = (movie) => {
    if (isInList(movie.id)) {
      removeFromList(movie.id);
    } else {
      addToList(movie);
    }
  };

  return (
    <MyListContext.Provider
      value={{ myList, addToList, removeFromList, isInList, toggleListItem }}
    >
      {children}
    </MyListContext.Provider>
  );
};

export const useMyList = () => {
  const context = useContext(MyListContext);
  if (!context) {
    throw new Error('useMyList must be used within MyListProvider');
  }
  return context;
};
