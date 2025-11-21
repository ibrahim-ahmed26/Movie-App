import WatchListCard from "../components/WatchListCard";
import { useMovie } from "../services/context";

export default function WatchList() {
  const { watchList } = useMovie();
  return (
    <div className="mt-10">
      {watchList.map((movie) => (
        <WatchListCard movie={movie} />
      ))}
    </div>
  );
}
