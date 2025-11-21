import { useState } from "react";
import { useMovie } from "../services/context";
import ErrorMessage from "./ErrorMessage";
import MovieCard from "./MovieCard";
import Spinner from "./Spinner";

export default function MovieList() {
  const { movies, query, isLoading, error } = useMovie();
  const [activeCard, setActiveCard] = useState(null);
  if (!query)
    return (
      <div className="animate-pulse text-3xl text-center">Start Typing...</div>
    );
  if (isLoading) {
    return <Spinner />;
  }
  if (error) {
    return <ErrorMessage message={error} />;
  }
  return (
    <div className="grid md:grid-cols-2 grid-cols-1 lg:grid-cols-4 gap-4">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbId}
          movie={movie}
          activeCard={activeCard}
          setActiveCard={setActiveCard}
        />
      ))}
    </div>
  );
}
