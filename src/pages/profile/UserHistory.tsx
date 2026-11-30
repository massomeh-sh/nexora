import { getUserHistoryReviewedOptions } from "@/api/productQueries";
import ProfileCard from "@/components/wishlist/ProfileCard";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import DotsSpinner from "@/UI/DotsSpinner";
import { useQuery } from "@tanstack/react-query";
import { type JSX } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link, useNavigate } from "react-router";

function UserHistoryPage(): JSX.Element {
  const { data, isLoading } = useQuery(getUserHistoryReviewedOptions());
  const navigate = useNavigate();

  useLockBodyScroll();

  return (
    <section
      dir="ltr"
      className="max-2xl:overflow-y-auto max-2xl:scrollbar-y-auto max-2xl:fixed max-2xl:inset-0 max-2xl:z-[102] max-2xl:bg-white"
    >
      <div
        dir="rtl"
        className="flex items-center justify-between max-2xl:justify-start max-2xl:gap-2 max-2xl:py-6 max-2xl:px-6 max-2xl:border-b max-2xl:border-light-gray max-2xl:pb-5"
      >
        <button
          onClick={() => navigate("/profile")}
          aria-label="بازگشت به صفحه قبل"
          type="button"
          className="2xl:hidden text-dark-gray cursor-pointer"
        >
          <FaArrowRightLong size={20} />
        </button>
        <h1 className="text-lg font-semibold">بازدید های اخیر</h1>
      </div>
      {isLoading && (
        <div className="py-30">
          <DotsSpinner />
        </div>
      )}
      {!isLoading && (
        <ul
          dir="rtl"
          className="grid grid-cols-2 max-2xl:grid-cols-1 border-light-gray 2xl:mt-10 max-2xl:pb-5"
        >
          {data?.items.map((p) => (
            <li
              key={p._id}
              className="not-last:border-b border-light-gray px-2 pt-12 pb-4 odd:border-e max-2xl:px-6 2xl:hover:shadow-[0_0_12px_rgba(0,0,0,0.20)]"
            >
              <Link
                to={`/product/${p.name}?product_id=${p._id}`}
                className="block h-full"
              >
                <ProfileCard product={p} cardName="history" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default UserHistoryPage;
