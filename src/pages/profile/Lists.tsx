import { profileGetWishlistOptions } from "@/api/profileQueries";
import ProfileWishlistCard from "@/components/wishlist/ProfileWishlistCard";
import { PROFILE_SORT_OPTIONS } from "@/constants/sortOptions";
import ProfileWishlistCardSkeleton from "@/skeleton/ProfileWishlistCardSkeleton";
import type { ProfileSortOptionsValue } from "@/types/wishlist";
import DotsSpinner from "@/UI/DotsSpinner";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState, type JSX } from "react";
import { FaSortAmountDownAlt } from "react-icons/fa";
import { Link } from "react-router";
import { toast } from "sonner";

function ListsPage(): JSX.Element {
  const [sortBy, setSortBy] = useState<ProfileSortOptionsValue>("newest");

  const { data, isError, error, isLoading } = useQuery(
    profileGetWishlistOptions(sortBy),
  );

  const isWishlistEmpty = data?.wishlist.length === 0;

  useEffect(() => {
    if (isError) {
      toast.error(error?.message || "خطا در دریافت لیست علاقه‌مندی‌ها", {
        id: "wishlist-error",
      });
    }
  }, [isError, error]);

  return (
    <section className="flex flex-col gap-5">
      <h2 className="text-lg font-semibold border-b border-light-gray pb-4">
        لیست ها
      </h2>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap items-center gap-5">
          <p className="text-dark-gray flex items-center gap-4">
            <FaSortAmountDownAlt size={20} />

            <span>مرتب سازی:</span>
          </p>
          {PROFILE_SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSortBy(opt.value)}
              type="button"
              className={`cursor-pointer transition-colors duration-300 ${opt.value === sortBy ? "text-primary-blue" : ""}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {!isWishlistEmpty && (
          <div>
            {isLoading ? (
              <DotsSpinner />
            ) : (
              <span className="text-dark-gray text-sm">
                {data?.wishlist.length} کالا{" "}
              </span>
            )}{" "}
          </div>
        )}
      </div>

      {isLoading && <ProfileWishlistCardSkeleton />}
      {!isLoading && (
        <div>
          {data?.wishlist.length === 0 ? (
            <p className="text-center p-10 text-dark-gray">
              محصولی در علاقه مندی های شما یافت نشد!{" "}
            </p>
          ) : (
            <ul className="grid grid-cols-2 border-t border-light-gray">
              {data?.wishlist.map((p) => (
                <li
                  key={p._id}
                  className="border-b border-light-gray px-2 pt-12 pb-4 odd:border-e hover:shadow-[0_0_12px_rgba(0,0,0,0.20)]"
                >
                  <Link
                    to={`/product/${p.name}?product_id=${p._id}`}
                    className="block h-full"
                  >
                    <ProfileWishlistCard product={p} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

export default ListsPage;
