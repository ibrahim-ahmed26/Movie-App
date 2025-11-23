import { useState } from "react";
import { FaStar } from "react-icons/fa";

export default function Stars({ movieId, onRatingChange }) {
  const [hoverStars, setHoverStars] = useState(0);
  const [rating, setRating] = useState(0);
  const starsNumbers = [1, 2, 3, 4, 5];
  const handleStarRating = (star) => {
    setRating(star);
    onRatingChange(movieId, star);
  };
  return (
    <div className="flex gap-2 my-2">
      {starsNumbers.map((star) => (
        <div
          className="cursor-pointer"
          onClick={() => handleStarRating(star)}
          onMouseEnter={() => setHoverStars(star)}
          onMouseLeave={() => setHoverStars(0)}
          key={star}
        >
          {star <= (hoverStars || rating) ? (
            <FaStar fill="yellow" />
          ) : (
            <FaStar />
          )}
        </div>
      ))}
    </div>
  );
}
