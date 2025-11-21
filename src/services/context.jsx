/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

const MovieContext = createContext();
function MovieProvider({ children }) {
  const API_KEY = "7b9d26f7";
  const [isLoading, setIsLoading] = useState(false);
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState("home");
  const [watchList, setWatchList] = useState([]);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  function addToWatchList(movie) {
    setWatchList((prev) => [...prev, movie]);
  }
  useEffect(() => {
    async function fetchMovies() {
      if (!query) return;
      setIsLoading(true);
      try {
        const result = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
        );
        const data = await result.json();
        if (data.Response === "True") {
          setMovies(data.Search);
          setError(null);
        } else {
          setMovies([]);
          setError(data.Error);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchMovies();
  }, [query]);
  return (
    <MovieContext.Provider
      value={{
        isLoading,
        movies,
        error,
        setQuery,
        query,
        page,
        setPage,
        addToWatchList,
        watchList,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}
function useMovie() {
  const context = useContext(MovieContext);
  if (context === undefined)
    throw new Error("Context Provider User Where It's not it Place !");
  return context;
}
export { MovieProvider, useMovie };
