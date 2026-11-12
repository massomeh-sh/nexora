import { getMyOrdersOptions } from "@/api/orderQueries";
import { profileGetSummaryOptions } from "@/api/profileQueries";
import OrderSummaryCard from "@/components/order/OrderSummaryCard";
import type { OrderTab, SummaryDetail } from "@/types/order";
import DotsSpinner from "@/UI/DotsSpinner";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState, type JSX } from "react";
import { CiSearch } from "react-icons/ci";
import { useSearchParams } from "react-router";
import { toast } from "sonner";
import EmptyNoteIcon from "../../assets/icons/empty-note.svg?react";
import { orderTabs } from "@/constants/orderTabs";
import { calcOrderDiscount } from "@/utils/calcOrderDiscount";
import SearchIcon from "../../assets/icons/search.svg?react";
import EyeBallCameraIcon from "../../assets/icons/eyeBallCamera.svg?react";
import { IoIosCloseCircle } from "react-icons/io";
import { FaCircleExclamation } from "react-icons/fa6";

function OrdersPage(): JSX.Element {
  const [searchParams, setSearchParams] = useSearchParams();
  const inputRef = useRef<HTMLInputElement>(null);
  const searchTerm = searchParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(() => searchTerm);

  const {
    data,
    isLoading: summaryLoading,
    isError,
    error,
  } = useQuery(profileGetSummaryOptions());

  const activeTab = (searchParams.get("activeTab") || "current") as OrderTab;
  const activeTabDetail = orderTabs[activeTab];
  const searchIsOpen = searchParams.get("search");

  const { data: ordersData, isLoading: ordersLoading } = useQuery(
    getMyOrdersOptions(activeTab, searchTerm),
  );

  const orderIsEmpty = ordersData?.orders.length === 0;

  console.log(ordersData);

  useEffect(() => {
    if (isError) {
      toast.error(error.message);
    }
  }, [isError, error]);

  const summaryData = data?.summary;
  const isLoading = summaryLoading || ordersLoading;

  const handleOpenSearch = () => {
    setSearchParams((prev) => {
      prev.set("search", "true");
      return prev;
    });
  };

  const handleCloseSearch = () => {
    setSearchQuery("");
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.delete("search");
      params.delete("q");
      return params;
    });
  };

  const summaryDetails: SummaryDetail[] = [
    {
      id: 1,
      label: "جاری",
      value: summaryData?.ordersInProgress,
      query: "current",
    },
    {
      id: 2,
      label: "تحویل شده",
      value: summaryData?.ordersDelivered,
      query: "delivered",
    },
    {
      id: 3,
      label: "مرجوع شده",
      value: summaryData?.ordersReturned,
      query: "returned",
    },
    {
      id: 4,
      label: "لغو شده",
      value: summaryData?.ordersCancelled,
      query: "cancelled",
    },
  ];

  const handleUpdateQueryParam = (newTab: OrderTab) => {
    setSearchParams({ activeTab: newTab });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams((prev) => {
      prev.set("q", searchQuery.trim());
      return prev;
    });
  };

  if (searchIsOpen) {
    return (
      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        <div className="flex items-center pb-2 border-b border-primary-blue">
          <button
            type="button"
            onClick={() => inputRef.current?.focus()}
            aria-hidden
            className=""
          >
            <CiSearch size={25} />
          </button>
          <input
            name="search"
            ref={inputRef}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-2 caret-primary-blue outline-none "
            placeholder="عنوان کالا یا شماره سفارش"
          />
          <button type="button" onClick={handleCloseSearch}>
            <IoIosCloseCircle size={25} className="" />
          </button>
        </div>

        <div>
          {!searchTerm ? (
            <span className="block my-20">
              <SearchIcon className="w-full" />
            </span>
          ) : isLoading ? (
            <DotsSpinner />
          ) : orderIsEmpty ? (
            <div className="flex flex-col gap-5 items-center justify-center">
              <EyeBallCameraIcon />
              <div className="flex gap-5 items-start border border-light-gray py-4 px-6 w-sm rounded-lg">
                <FaCircleExclamation color="#FFBF00" className="mt-1.5" />
                <div>
                  <p className="text-lg text-dark-blue">
                    کالایی با این مشخصات پیدا نکردیم
                  </p>
                  <span className="text-sm text-dark-gray">
                    پیشنهاد میکنیم فیلتر ها را تغییر دهید
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {ordersData?.orders.map((o) => {
                const discountPrice = calcOrderDiscount(o.items);

                return (
                  <li key={o._id}>
                    <OrderSummaryCard
                      order={o}
                      icon={activeTabDetail.icon}
                      title={activeTabDetail.label}
                      className={activeTabDetail.className}
                      discountPrice={discountPrice}
                    />
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </form>
    );
  }

  return (
    <>
      {!searchIsOpen && (
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold">تاریخچه سفارشات</h1>
            <button
              onClick={handleOpenSearch}
              aria-label="جستجو برای سفارش ها"
              className="cursor-pointer"
            >
              <CiSearch size={25} />
            </button>
          </div>

          <ul className="flex items-center gap-12 text-lg border-b pb-4 border-light-gray -mx-6 px-6 mt-4">
            {summaryDetails.map((s) => {
              const selectedTab = s.query === activeTab;
              return (
                <li key={s.id}>
                  <button
                    onClick={() => handleUpdateQueryParam(s.query)}
                    className={`relative flex items-center gap-1 ${selectedTab ? "-translate-y-1 after:absolute after:w-full after:h-1.5 after:rounded-b-2xl after:bg-primary-blue after:-bottom-5 after:inset-x-0 text-primary-blue font-semibold " : "text-dark-gray translate-y-0"} cursor-pointer`}
                  >
                    <span>{s.label}</span>
                    <span
                      className={`flex items-center justify-center min-w-6 h-6 px-1 text-sm rounded-lg ${selectedTab ? "bg-primary-blue" : "bg-gray-400"} text-white`}
                    >
                      {s.value}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {isLoading ? (
            <DotsSpinner />
          ) : (
            <div>
              {ordersData?.count === 0 ? (
                <p className="flex flex-col items-center justify-center gap-5 p-20">
                  <EmptyNoteIcon />
                  <span className="text-darkest-gray">
                    {" "}
                    سفارشی در بخش «{activeTabDetail.label}» وجود ندارد
                  </span>
                </p>
              ) : (
                <ul className="flex flex-col gap-4">
                  {ordersData?.orders.map((o) => {
                    const discountPrice = calcOrderDiscount(o.items);

                    return (
                      <li key={o._id}>
                        <OrderSummaryCard
                          order={o}
                          icon={activeTabDetail.icon}
                          title={activeTabDetail.label}
                          className={activeTabDetail.className}
                          discountPrice={discountPrice}
                        />
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default OrdersPage;
