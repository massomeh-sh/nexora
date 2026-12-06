import { profileGetWishlistOptions } from "@/api/profileQueries";
import ProfileCard from "@/components/wishlist/ProfileCard";
import { PROFILE_SORT_OPTIONS } from "@/constants/sortOptions";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import ProfileWishlistCardSkeleton from "@/skeleton/ProfileWishlistCardSkeleton";
import type { ProfileSortOptionsValue } from "@/types/wishlist";
import DotsSpinner from "@/UI/DotsSpinner";
import { useQuery } from "@tanstack/react-query";
import { useState, type JSX } from "react";
import { FaSortAmountDownAlt } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link, useNavigate } from "react-router";

function ListsPage(): JSX.Element {
  const [sortBy, setSortBy] = useState<ProfileSortOptionsValue>("newest");
  const navigate = useNavigate();

  const { data, isLoading } = useQuery(profileGetWishlistOptions(sortBy));
  useLockBodyScroll();

  const isWishlistEmpty = data?.wishlist.length === 0;

  return (
    <section
      dir="ltr"
      className="max-2xl:overflow-y-auto max-2xl:scrollbar-auto max-2xl:fixed max-2xl:inset-0 max-2xl:z-[102] max-2xl:bg-white"
    >
      <div dir="rtl" className=" flex flex-col">
        <div className="flex items-center justify-between max-2xl:justify-start max-2xl:gap-2 max-2xl:py-6 max-2xl:px-6 max-2xl:border-b max-2xl:border-light-gray max-2xl:pb-5">
          <button
            onClick={() => navigate("/profile")}
            aria-label="بازگشت به صفحه قبل"
            type="button"
            className="2xl:hidden text-dark-gray cursor-pointer"
          >
            <FaArrowRightLong size={20} />
          </button>
          <h1 className="text-lg font-semibold">لیست ها</h1>
        </div>

        {!isWishlistEmpty && (
          <div className="flex items-center justify-between max-2xl:px-6 2xl:mt-8 mt-4 pb-4 max-2xl:text-sm">
            <div className="flex flex-wrap items-center gap-5 max-md:gap-2">
              <p className="text-dark-gray flex items-center gap-4 max-md:gap-2">
                <FaSortAmountDownAlt size={20} />

                <span>مرتب سازی:</span>
              </p>
              {PROFILE_SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setSortBy(opt.value)}
                  type="button"
                  className={`cursor-pointer transition-colors duration-300 ${opt.value === sortBy ? "text-primary-blue" : ""} text-xs`}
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
        )}
        {isLoading && <ProfileWishlistCardSkeleton />}
        {!isLoading && (
          <div>
            {data?.wishlist.length === 0 ? (
              <p className="text-center p-10 text-dark-gray">
                محصولی در علاقه مندی های شما یافت نشد!{" "}
              </p>
            ) : (
              <ul className="grid grid-cols-2 max-2xl:grid-cols-1 border-t border-light-gray">
                {data?.wishlist.map((p) => (
                  <li
                    key={p._id}
                    className="not-last:border-b border-light-gray px-6 pt-12 pb-4 odd:border-e 2xl:hover:shadow-[0_0_12px_rgba(0,0,0,0.20)]"
                  >
                    <Link
                      to={`/product/${p.name}?product_id=${p._id}`}
                      className="block h-full"
                    >
                      <ProfileCard product={p} cardName="wishlist" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default ListsPage;
