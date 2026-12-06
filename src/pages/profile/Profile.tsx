import { profileGetSummaryOptions } from "@/api/profileQueries";
import DotsSpinner from "@/UI/DotsSpinner";
import { useQuery } from "@tanstack/react-query";
import { type JSX } from "react";
import InProgressOrderIcon from "../../assets/icons/current-order.svg?react";
import DeliveredOrderIcon from "../../assets/icons/delivered-order.svg?react";
import ReturnedOrderIcon from "../../assets/icons/returned-order.svg?react";
import CancelledOrderIcon from "../../assets/icons/cancel-order.svg?react";
import type { SummaryDetails } from "@/types/profileTypes";
import { Link } from "react-router";
import { MdKeyboardArrowLeft } from "react-icons/md";

function ProfilePage(): JSX.Element {
  const { data, isLoading } = useQuery(profileGetSummaryOptions());

  const summaryData = data?.summary;

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <DotsSpinner />
      </div>
    );
  }

  const summary: SummaryDetails[] = [
    {
      id: 1,
      label: `${summaryData?.ordersInProgress}`,
      desc: "جاری",
      icon: InProgressOrderIcon,
      query: "current",
    },
    {
      id: 2,
      label: `${summaryData?.ordersDelivered}`,
      desc: "تحویل شده",
      icon: DeliveredOrderIcon,
      query: "returned",
    },
    {
      id: 3,
      label: `${summaryData?.ordersReturned}`,
      desc: "مرجوع شده",
      icon: ReturnedOrderIcon,
      query: "returned",
    },
    {
      id: 4,
      label: `${summaryData?.ordersCancelled}`,
      desc: "کنسل شده",
      icon: CancelledOrderIcon,
      query: "cancelled",
    },
  ];

  return (
    <section className="flex flex-col gap-10">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold border-b-3 border-primary-blue w-fit pb-3">
          سفارش های من
        </h1>
        <Link
          to="orders"
          type="button"
          className="flex text-primary-blue items-center justify-center gap-0.5 max-md:text-sm"
        >
          <span>مشاهده همه</span>
          <MdKeyboardArrowLeft />
        </Link>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-y-6 w-full max-2xl:border-b border-lightest-gray pb-8">
        {summary.map((s) => {
          const Icon = s.icon;

          return (
            <li
              key={s.id}
              className="flex min-h-24 md:not-last:border-l border-lightest-gray"
            >
              <Link
                to={`orders/?activeTab=${s.query}`}
                className="flex flex-1 max-2xl:flex-col items-center justify-center gap-3 w-full "
              >
                <div className="max-2xl:relative">
                  <Icon />
                  <span className="2xl:hidden absolute -bottom-1 -left-2 bg-lightest-gray size-6 flex items-center justify-center rounded-sm">
                    {s.label}
                  </span>
                </div>
                <p className="flex flex-col gap-1">
                  <span className="text-lg max-2xl:hidden">
                    {s.label} سفارش
                  </span>
                  <span className="text-dark-gray text-sm">{s.desc}</span>
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default ProfilePage;
