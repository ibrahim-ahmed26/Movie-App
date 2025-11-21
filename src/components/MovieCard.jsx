import { useMovie } from "../services/context";
import WatchListCard from "./WatchListCard";

export default function MovieCard({ movie, activeCard, setActiveCard }) {
  const {
    Poster: poster,
    Title: title,
    Type: type,
    Year: year,
    imdbID: id,
  } = movie || {
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZjhlM2ZhMzUtMzU4ZC00ZjAyLWIxZmYtOWY4N2RlMWEzYTcwXkEyXkFqcGc@._V1_SX300.jpg",
    Title: "Beta Test",
    Type: "movie",
    Year: "2016",
    imdbID: "tt4244162",
  };

  const isActive = activeCard === id;

  const fallbackImage =
    "https://via.placeholder.com/300x450/1f2937/ffffff?text=No+Image+Available";

  const imageSrc = poster && poster !== "N/A" ? poster : fallbackImage;
  const { setPage, addToWatchList } = useMovie();
  return (
    <div
      className="relative w-80 h-96 rounded-lg overflow-hidden group cursor-pointer"
      onClick={() => setActiveCard(isActive ? null : id)}
    >
      <img
        className={`w-full h-full object-cover transition-all duration-300 group-hover:blur-sm group-hover:scale-110 ${
          isActive ? "blur-sm scale-110" : ""
        }`}
        alt={title}
        src={imageSrc}
        onError={(e) => {
          e.target.src = fallbackImage;
        }}
      />

      <div
        className={`absolute inset-0  transition-all duration-300 group-hover:bg-opacity-60 ${
          isActive ? "bg-opacity-60" : "bg-opacity-0"
        }`}
      />

      <div
        className={`absolute bottom-0 left-0 right-0 p-6 text-white transform transition-transform duration-300 group-hover:translate-y-0 ${
          isActive ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <h1 className="text-2xl font-bold mb-2">{title}</h1>
        <p className="text-lg mb-1">{year}</p>
        <p className="text-sm text-gray-300 capitalize">{type}</p>
        <button
          className="border-2 duration-300 cursor-pointer px-4 py-2 border-gray-300 mt-4 hover:bg-gray-300 hover:text-gray-600 transition-all"
          onClick={(e) => {
            e.stopPropagation();
            addToWatchList(movie);
            setPage("watchlist");
          }}
        >
          Add To WatchList
        </button>
      </div>
    </div>
  );
}
