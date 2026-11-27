import { getUserHistoryReviewedOptions } from "@/api/productQueries";
import ProfileCard from "@/components/wishlist/ProfileCard";
import DotsSpinner from "@/UI/DotsSpinner";
import { useQuery } from "@tanstack/react-query";
import { type JSX } from "react";
import { Link } from "react-router";

function UserHistoryPage(): JSX.Element {
  const { data, isLoading } = useQuery(getUserHistoryReviewedOptions());

  return (
    <section>
      <h2 className="text-lg font-semibold border-b-3 pb-3 border-primary-blue w-fit ">
        بازدید های اخیر
      </h2>
      {isLoading && (
        <div className="py-30">
          <DotsSpinner />
        </div>
      )}
      {!isLoading && (
        <ul className="grid grid-cols-2 border-light-gray mt-10">
          {data?.items.map((p) => (
            <li
              key={p._id}
              className="border-b border-light-gray px-2 pt-12 pb-4 odd:border-e hover:shadow-[0_0_12px_rgba(0,0,0,0.20)]"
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
