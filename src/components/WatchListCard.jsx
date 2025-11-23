import { useMovie } from "../services/context";
import Stars from "./Stars";

export default function WatchListCard({ movie }) {
  const { Poster: poster, Title: title, Type: type, imdbID: id } = movie;
  const { activeCard, setActiveCard, removeFromWatchList, updateMovie } =
    useMovie();
  const isActive = activeCard === id;
  function handleRating(id, rating) {
    updateMovie(id, rating);
  }
  return (
    <div className="bg-gray-700   flex justify-between items-center mt-5 px-2 py-4 rounded-lg">
      <div
        className="flex gap-1 group relative cursor-pointer overflow-hidden"
        onClick={() => setActiveCard(isActive ? null : id)}
      >
        <img
          src={poster}
          className={`w-2/4 h-full rounded-lg group hover:blur-sm hover:scale-110 transition-all duration-500
             ${isActive ? "blur-sm scale-110" : null}
            `}
        />
        <div
          className={`absolute  px-1  transition-all bg-gray-100 rounded-lg text-gray-600 w-41 duration-500 ${
            isActive ? "bottom-0" : "bottom-[-500px] group-hover:bottom-0"
          }`}
        >
          <p className="capitalize w-full font-semibold">{title}</p>
          <p className="capitalize ">{type}</p>
          <Stars movieId={id} onRatingChange={handleRating} />
        </div>
      </div>

      <button
        className="text-red-200 border-red-600 cursor-pointer bg-red-600 rounded-full px-4 py-2"
        onClick={() => removeFromWatchList(id)}
      >
        Remove
      </button>
    </div>
  );
}
