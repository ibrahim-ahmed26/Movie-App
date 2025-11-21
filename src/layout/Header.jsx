import { FaBookmark } from "react-icons/fa";
import {  HiFilm, HiSearch } from "react-icons/hi";


export default function Header() {
  return (
    <div className="flex justify-between cursor-pointer">
      <div className="flex items-center gap-0.5">
        <HiFilm className="text-4xl text-red-600" />
        <h2>Movie Finder</h2>
      </div>
      <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        <HiSearch className="text-2xl" />
        <span>Search</span>
      </div>
      <div className="flex items-center gap-1">
        <FaBookmark className="text-2xl" />
        <span>Watchlist</span>
      </div>
      </div>
      
    </div>
  );
}
