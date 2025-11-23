import WatchListCard from "../components/WatchListCard";
import { useMovie } from "../services/context";

export default function WatchList() {
  const { watchList, setPage } = useMovie();
  const movieCount = watchList.filter((movie) => movie.Type === "movie").length;
  const seriesCount = watchList.filter(
    (movie) => movie.Type === "series"
  ).length;

  return (
    <div className="mt-10">
      {watchList.length === 0 ? (
        <div className="flex justify-center items-center flex-col gap-2">
          <p className="md:text-3xl ">Start Add To Your List</p>
          <button
            onClick={() => setPage("home")}
            className="px-4 py-2 text-gray-200 border-gray-500 bg-gray-500 cursor-pointer rounded-lg hover:translate-y-1.5 transition-all duration-200"
          >
            Search
          </button>
        </div>
      ) : (
        <div className="flex justify-center flex-col items-center gap-2">
          <h3 className="md:text-2xl">Total Movies Selected</h3>
          <div className="flex w-2/4 bg-gray-700 justify-between  gap-2 items-center px-2 py-4 rounded-lg">
            <div className="flex flex-col items-center">
              <p>Total Items</p>
              <span>{watchList.length}</span>
            </div>
            <div className="flex flex-col items-center">
              <p>Total Movies</p>
              <span>{movieCount}</span>
            </div>
            <div className="flex flex-col items-center">
              <p>Total Series</p>
              <span>{seriesCount}</span>
            </div>
          </div>
        </div>
      )}
      {watchList.map((movie) => (
        <WatchListCard movie={movie} key={movie.imdbID} />
      ))}
    </div>
  );
}
