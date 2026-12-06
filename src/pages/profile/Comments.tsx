import { profileGetReviewsOptions } from "@/api/profileQueries";
import { reviewTabs } from "@/constants/reviewsTabs";
import type {
  MyCommentItem,
  MyCommentsResponse,
  ReviewTab,
} from "@/types/profileTypes";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState, type JSX } from "react";
import DotsSpinner from "@/UI/DotsSpinner";
import { useNavigate, useSearchParams } from "react-router";
import MyReview from "@/UI/MyReview";
import ProductStandPoint from "@/components/product/ProductStandPoint";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { FaArrowRightLong } from "react-icons/fa6";

function CommentsPage(): JSX.Element {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = (searchParams.get("activeTab") ?? "pending") as ReviewTab;
  const [selectedReview, setSelectedReview] = useState<
    MyCommentItem | undefined
  >();
  const navigate = useNavigate();

  const { data, isLoading } = useQuery(profileGetReviewsOptions(activeTab));

  const activeTabDetail = useMemo(() => {
    return reviewTabs.find((t) => t.query === activeTab);
  }, [reviewTabs, activeTab]);

  const handleUpdateQueryParam = (newTab: ReviewTab) => {
    setSearchParams({ activeTab: newTab });
  };

  const handleEdit = (review: MyCommentItem) => {
    setSelectedReview(review);
  };

  const ActiveIcon = activeTabDetail?.icon;
  useLockBodyScroll();

  return (
    <section
      dir="ltr"
      className="max-2xl:overflow-y-auto max-2xl:scrollbar-y-auto max-2xl:fixed max-2xl:inset-0 max-2xl:z-[102] max-2xl:bg-white"
    >
      <div dir="rtl">
        <div className="flex items-center justify-between max-2xl:justify-start max-2xl:gap-2 max-2xl:py-6 max-2xl:px-6 max-2xl:border-b max-2xl:border-light-gray max-2xl:pb-5">
          <button
            onClick={() => navigate("/profile")}
            aria-label="بازگشت به صفحه قبل"
            type="button"
            className="2xl:hidden text-dark-gray cursor-pointer"
          >
            <FaArrowRightLong size={20} />
          </button>
          <h1 className="text-lg font-semibold">دیدگاه ها و پرسش ها</h1>
        </div>
        <ul className="flex items-center 2xl:gap-12 max-2xl:justify-between text-lg max-md:text-sm text-dark-gray border-b pb-4 border-light-gray 2xl:-mx-6 px-6 mt-8">
          {reviewTabs.map((t) => {
            const isSelected = t.query === activeTab;
            return (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => handleUpdateQueryParam(t.query)}
                  className={`relative cursor-pointer ${isSelected ? "profile-tab" : ""}`}
                >
                  {t.label}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="p-4">
          {isLoading && (
            <span className="mt-8 block">
              <DotsSpinner />
            </span>
          )}
          {!isLoading && data?.count === 0 && (
            <span className="p-20 flex flex-col items-center justify-center gap-5">
              {ActiveIcon && <ActiveIcon />}
              <p className="text-darkest-gray">
                {activeTabDetail?.emptyMessage}
              </p>
            </span>
          )}
        </div>

        {activeTab === "comments" && (
          <ul className="flex flex-col gap-4">
            {(data as MyCommentsResponse)?.items.map((r) => (
              <li
                key={r.productId}
                className="2xl:-mx-4 not-last:border-b not-last:border-lightest-gray p-6 max-2xl:px-0"
              >
                <MyReview review={r} onEdit={handleEdit} />
              </li>
            ))}
          </ul>
        )}

        {selectedReview && (
          <ProductStandPoint
            review={selectedReview}
            productId={selectedReview?.productId}
            open={!!selectedReview}
            onClose={() => setSelectedReview(undefined)}
          />
        )}
      </div>
    </section>
  );
}

export default CommentsPage;
