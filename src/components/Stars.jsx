import { useState } from "react";
import { FaStar } from "react-icons/fa";

export default function Stars() {
  const [hoverStars, setHoverStars] = useState(0);
  const [rating, setRating] = useState(0);
  const starsNumbers = [1, 2, 3, 4, 5];
  return (
    <div className="flex gap-2 my-2">
      {starsNumbers.map((star) => (
        <div
          className="cursor-pointer"
          onClick={() => setRating(star)}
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
