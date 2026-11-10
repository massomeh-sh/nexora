import { type JSX, useState } from "react";
import { FaRegStar, FaStar } from "react-icons/fa";

interface StarRatingProps {
  rating: number;
  updateRating: (rating: number) => void;
  numberBased?: boolean;
}

const RATING_LETTER_LABELS = [
  "خیلی بد",
  "ضعیف",
  "متوسط",
  "خوب",
  "عالی",
] as const;
const RATING_NUMBER_LABELS = [1, 2, 3, 4, 5] as const;

function StarRating({
  rating,
  updateRating,
  numberBased = false,
}: StarRatingProps): JSX.Element {
  const [hover, setHover] = useState(0);
  const activeValue = hover || rating;

  return (
    <div className="flex flex-col gap-1 items-center justify-center">
      <ul onMouseLeave={() => setHover(0)} className="flex items-center gap-2">
        {Array.from({ length: 5 }).map((_, index) => {
          const value = index + 1;
          const Icon = value <= activeValue ? FaStar : FaRegStar;
          return (
            <li key={value}>
              <button
                onClick={() => updateRating(value)}
                onMouseEnter={() => setHover(value)}
                type="button"
                aria-label={`${value}ستاره `}
              >
                <Icon className="text-yellow-300" size={25} />
                {numberBased && (
                  <span className="text-dark-gray">
                    {RATING_NUMBER_LABELS[value - 1]}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      {!numberBased && (
        <p className="text-sm text-dark-gray">
          {activeValue
            ? RATING_LETTER_LABELS[activeValue - 1]
            : "برای امتیاز دادن ستاره ها را لمس کنید"}
        </p>
      )}
    </div>
  );
}

export default StarRating;
