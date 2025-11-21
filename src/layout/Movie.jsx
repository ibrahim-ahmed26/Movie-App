import MovieList from "../components/MovieList";
import { useMovie } from "../services/context";
import WatchList from "./WatchList";

export default function Movie() {
  const { page } = useMovie();
  return <>{page === "home" ? <MovieList /> : <WatchList />}</>;
}
