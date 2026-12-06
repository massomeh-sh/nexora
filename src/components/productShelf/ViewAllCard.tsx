import { Link } from "react-router";

interface ViewALlCartProps {
  images: string[] | undefined;
  href: string;
}

const angles = [-8, 14, -30];
const offsets = [
  { x: -20, y: -10 },
  { x: 12, y: 3 },
  { x: -25, y: 15 },
];
const durations = [300, 200, 100];

function ViewAllCard({ images, href }: ViewALlCartProps) {
  if (!images) {
    return <p>مشکلی در نمایش تصاویر بوجود آمد</p>;
  }

  return (
    <Link
      to={href}
      className="flex shrink-0 w-46 max-lg:w-42 flex-col items-center justify-center gap-12 h-full max-lg:bg-white border border-lightest-gray rounded-2xl"
    >
      <div
        style={{ transform: "scale(calc(0.7 + var(--p) * 0.3))" }}
        className="relative w-24 h-24 ml-4"
      >
        {images?.map((img, index) => (
          <div
            key={img}
            style={{
              zIndex: index,
              transform: `translate(calc(var(--p) * ${offsets[index].x}px), calc(var(--p) * ${offsets[index].y}px)) rotate(calc(var(--p)*${angles[index]}deg))`,
              transitionProperty: "transform",
              transitionDuration: `${durations[index]}ms`,
            }}
            className={`absolute inset-0 h-full w-full rounded-3xl bg-white border shadow-sm border-light-gray`}
          >
            <img
              src={`${import.meta.env.VITE_API_BASE_URL}${img}`}
              alt=""
              className="w-full h-full object-contain p-2"
            />
          </div>
        ))}
      </div>

      <span className="font-medium text-sm">مشاهده همه</span>
    </Link>
  );
}

export default ViewAllCard;
