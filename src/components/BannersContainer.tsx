import type { Banner } from "@/types/product";
import { Link } from "react-router";

interface BannersContainerProps {
  banners: Banner[];
  className?: string;
}

function BannersContainer({ banners, className = "" }: BannersContainerProps) {
  return (
    <ul className={`grid ${className} max-md:grid-cols-1 items-center gap-4`}>
      {banners.map((b) => (
        <li key={b.id} className="aspect-[4/3] aspect-auto">
          <Link to={`/product/${b.href}`}>
            <picture>
              <source srcSet={b.desktop} media="(max-width:767px)" />
              <source srcSet={b.mobile} />
              <img
                src={b.mobile}
                className="w-full h-full object-cover rounded-2xl"
                alt={b.alt}
              />
            </picture>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default BannersContainer;
