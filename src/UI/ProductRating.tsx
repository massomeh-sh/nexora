import { type JSX } from "react";
import { FaStar } from "react-icons/fa";

interface ProductRatingProps {
  // Props here
  rating: number;
}

function ProductRating({ rating }: ProductRatingProps): JSX.Element {
  return (
    <div className="flex items-center self-start justify-center gap-2">
      {Array.from({ length: 5 }).map((_, index) => {
        const starIndex = index + 1;

        if (starIndex <= Math.floor(rating)) {
          return <FaStar key={starIndex} className="text-amber-400" />;
        }

        if (starIndex === Math.ceil(rating) && rating % 1 !== 0) {
          return (
            <div key={starIndex} className="relative">
              <FaStar className="text-gray-300" />
              <div
                style={{ width: `${(rating % 1) * 100}%` }}
                className="absolute inset-0 overflow-hidden"
              >
                <FaStar className="text-amber-400" />
              </div>
            </div>
          );
        }

        return <FaStar key={starIndex} className="text-gray-300" />;
      })}
    </div>
  );
}

export default ProductRating;
