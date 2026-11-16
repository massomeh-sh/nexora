import { profileGetReviewsOptions } from "@/api/profileQueries";
import { reviewTabs } from "@/constants/reviewsTabs";
import type {
  MyCommentItem,
  MyCommentsResponse,
  ReviewTab,
} from "@/types/profileTypes";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState, type JSX } from "react";
import DotsSpinner from "@/UI/DotsSpinner";
import { useSearchParams } from "react-router";
import MyReview from "@/UI/MyReview";
import { toast } from "sonner";
import ProductStandPoint from "@/components/product/ProductStandPoint";

function CommentsPage(): JSX.Element {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = (searchParams.get("activeTab") ?? "pending") as ReviewTab;
  const [selectedReview, setSelectedReview] = useState<
    MyCommentItem | undefined
  >();

  const { data, isLoading, isError, error } = useQuery(
    profileGetReviewsOptions(activeTab),
  );

  useEffect(() => {
    if (isError) {
      toast.error(error.message || "خطایی در دریافت دیدگاه شما رخ داد", {
        id: "myComment-error",
      });
    }
  }, [isError, error]);

  const activeTabDetail = useMemo(() => {
    return reviewTabs.find((t) => t.query === activeTab);
  }, [reviewTabs, activeTab]);

  console.log(activeTabDetail);

  const handleUpdateQueryParam = (newTab: ReviewTab) => {
    setSearchParams({ activeTab: newTab });
  };

  const handleEdit = (review: MyCommentItem) => {
    setSelectedReview(review);
  };

  const ActiveIcon = activeTabDetail?.icon;

  return (
    <section>
      <h2 className="text-lg font-semibold">دیدگاه ها و پرسش ها</h2>
      <ul className="flex items-center gap-12 text-lg text-dark-gray border-b pb-4 border-light-gray -mx-6 px-6 mt-12">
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
            <p className="text-darkest-gray">{activeTabDetail?.emptyMessage}</p>
          </span>
        )}
      </div>

      {activeTab === "comments" && (
        <ul className="flex flex-col gap-4">
          {(data as MyCommentsResponse)?.items.map((r) => (
            <li
              key={r.productId}
              className="-mx-6 not-last:border-b not-last:border-lightest-gray p-6"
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
    </section>
  );
}

export default CommentsPage;
