import type { MyCommentItem } from "@/types/profileTypes";
import { Link } from "react-router";
import { BsThreeDotsVertical } from "react-icons/bs";
import { dateFormatter } from "@/utils/dateFormatter";
import { FaCircleCheck } from "react-icons/fa6";
import { useEffect, useRef, useState } from "react";
import { GrEdit } from "react-icons/gr";
import { MdDeleteOutline } from "react-icons/md";
import { useMutation } from "@tanstack/react-query";
import { profileDeleteMyReview } from "@/api/profile";
import { toast } from "sonner";
import { queryClient } from "@/routes/router";

interface MyReviewProps {
  review: MyCommentItem;
  onEdit: (review: MyCommentItem) => void;
}

function MyReview({ review, onEdit }: MyReviewProps) {
  const [showDropDown, setShowDropDown] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const { mutate } = useMutation({
    mutationFn: profileDeleteMyReview,
    onSuccess: async (data) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["comments"] }),
        queryClient.invalidateQueries({
          queryKey: ["product", review.productId],
        }),
      ]);
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  useEffect(() => {
    if (!showDropDown) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowDropDown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showDropDown, menuRef]);

  const handleDeleteReview = () => {
    mutate(review._id);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between border-b border-light-gray pb-5">
        <Link
          to={`/product/${review.productName}?product_id=${review.productId}`}
          className="flex gap-5"
        >
          <div className="w-15 h-15 shrink-0">
            {review.productImage ? (
              <img
                alt={review.productName}
                src={`${import.meta.env.VITE_API_BASE_URL}${review.productImage}`}
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <div className="w-full h-full bg-lightest-gray" />
            )}
          </div>
          <p className="line-clamp-2">{review.productName}</p>
        </Link>
        <div className="flex flex-col gap-2 items-end text-dark-gray">
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setShowDropDown((pre) => !pre)}
              className="cursor-pointer"
              type="button"
              aria-label="گزینه های دیگر"
              aria-expanded={showDropDown}
            >
              <BsThreeDotsVertical size={20} />
            </button>
            {showDropDown && (
              <div className="absolute top-full mt-1 left-2 z-10 shadow-[0_0_4px_0_rgba(0,0,0,0.2)] bg-white w-40 py-2 rounded-lg flex flex-col gap-2">
                <button
                  onClick={() => {
                    setShowDropDown(false);
                    onEdit(review);
                  }}
                  type="button"
                  className="flex items-center justify-start gap-3 w-full hover:bg-lightest-gray px-4 py-2 cursor-pointer"
                >
                  <GrEdit size={18} className="shrink-0" />
                  <span className="text-darkest-gray">ویرایش دیدگاه</span>
                </button>
                <button
                  onClick={handleDeleteReview}
                  type="button"
                  className="w-full hover:bg-lightest-gray flex items-center justify-start gap-2 text-primary-red px-4 py-2 cursor-pointer"
                >
                  <MdDeleteOutline size={20} className="shrink-0" />
                  <span className="text-darkest-gray">حذف دیدگاه</span>
                </button>
              </div>
            )}
          </div>
          <p className=" flex items-center gap-2 text-green-700 bg-green-100 rounded-full text-sm px-4 py-1">
            <FaCircleCheck />
            <span>تایید شده</span>
          </p>
        </div>
      </div>

      <p className="border-b border-light-gray pb-5">{review.comment}</p>
      <span className="text-dark-gray text-sm">
        {dateFormatter(review.createdAt)}
      </span>
    </div>
  );
}

export default MyReview;
