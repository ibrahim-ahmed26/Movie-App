import { FaSearch } from "react-icons/fa";
import { useMovie } from "../services/context";

export default function Search() {
  const { setQuery, query, page } = useMovie();
  if (page === "watchlist")
    return <h1 className="text-center animate-pulse text-3xl">WatchList</h1>;
  return (
    <div className="flex justify-center items-center mt-1">
      <div className="flex cursor-pointer relative justify-between items-center  w-2/4  rounded-full px-4 py-2 transition-all duration-300  bg-gray-700">
        <input
          type="search"
          placeholder="Search For Movies"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="outline-0 w-full md:px-4 md:py-2 px-2 py-1 border md:border-4  rounded-full focus:border-red-600 "
        />
        <FaSearch className="absolute text-xs md:text-xl right-8" />
      </div>
    </div>
  );
}
