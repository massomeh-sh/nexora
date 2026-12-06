import { getMyOrdersOptions } from "@/api/orderQueries";
import { profileGetSummaryOptions } from "@/api/profileQueries";
import OrderSummaryCard from "@/components/order/OrderSummaryCard";
import type { OrderTab, SummaryDetail } from "@/types/order";
import DotsSpinner from "@/UI/DotsSpinner";
import { useQuery } from "@tanstack/react-query";
import React, { useRef, useState, type JSX } from "react";
import { CiSearch } from "react-icons/ci";
import { useNavigate, useSearchParams } from "react-router";
import EmptyNoteIcon from "../../assets/icons/empty-note.svg?react";
import { orderTabs } from "@/constants/orderTabs";
import { calcOrderDiscount } from "@/utils/calcOrderDiscount";
import SearchIcon from "../../assets/icons/search.svg?react";
import EyeBallCameraIcon from "../../assets/icons/eyeBallCamera.svg?react";
import { IoIosCloseCircle } from "react-icons/io";
import { FaCircleExclamation } from "react-icons/fa6";
import { FaArrowRightLong } from "react-icons/fa6";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import OrderSearchInput from "@/UI/OrderSearchInput";

function OrdersPage(): JSX.Element {
  const [searchParams, setSearchParams] = useSearchParams();
  const inputRef = useRef<HTMLInputElement>(null);
  const searchTerm = searchParams.get("q") || "";
  const navigate = useNavigate();

  useLockBodyScroll();

  const [searchQuery, setSearchQuery] = useState(() => searchTerm);

  const { data, isLoading: summaryLoading } = useQuery(
    profileGetSummaryOptions(),
  );

  const activeTab = (searchParams.get("activeTab") || "current") as OrderTab;
  const activeTabDetail = orderTabs[activeTab];
  const searchIsOpen = searchParams.get("search");

  const { data: ordersData, isLoading: ordersLoading } = useQuery(
    getMyOrdersOptions(activeTab, searchTerm),
  );

  const orderIsEmpty = ordersData?.orders.length === 0;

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

  const handleChangeSearchQuery = (newQuery: string) => {
    setSearchQuery(newQuery);
  };

  const handleUpdateQueryParam = (newTab: OrderTab) => {
    setSearchParams({ activeTab: newTab });
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim() === "") return;
    setSearchParams((prev) => {
      prev.set("q", searchQuery.trim());
      return prev;
    });
  };

  const handleMobileSearchSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim() === "") return;
    setSearchParams((prev) => {
      prev.set("search", "true");
      prev.set("q", searchQuery.trim());
      return prev;
    });
  };

  if (searchIsOpen) {
    return (
      <section>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-8 max-2xl:gap-2 max-2xl:fixed max-2xl:inset-0 max-2xl:z-[102] max-2xl:bg-white max-2xl:overflow-hidden"
        >
          <div className="flex items-center pb-3 border-b border-primary-blue max-2xl:hidden">
            <button aria-hidden>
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
              <IoIosCloseCircle size={25} />
            </button>
          </div>

          <div className="w-full h-0.5 mt-5 bg-lightest-gray 2xl:hidden" />

          <OrderSearchInput
            inputValue={searchQuery}
            onChange={handleChangeSearchQuery}
            close={true}
            onCloseSearch={handleCloseSearch}
          />

          <div>
            {!searchTerm ? (
              <span className="block my-20">
                <SearchIcon className="w-full" />
              </span>
            ) : isLoading ? (
              <div className="my-20">
                <DotsSpinner />
              </div>
            ) : orderIsEmpty ? (
              <div className="flex flex-col max-2xl:h-dvh gap-5  max-2xl:border-b max-2xl:border-light-gray max-2xl:pb-5 items-center justify-center px-5">
                <EyeBallCameraIcon />
                <div className="flex gap-5 items-start border border-light-gray py-4 px-6 w-sm max-md:w-xs rounded-lg">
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
      </section>
    );
  }

  return (
    <section>
      {!searchIsOpen && (
        <div className="flex flex-col gap-4 max-2xl:gap-8 max-2xl:bg-white max-2xl:fixed max-2xl:inset-0 max-2xl:z-[101]">
          <div className="flex items-center justify-between max-2xl:justify-start max-2xl:gap-2 max-2xl:p-6 max-2xl:border-b max-2xl:border-light-gray max-2xl:pb-5">
            <button
              onClick={() => navigate("/profile")}
              aria-label="بازگشت به صفحه قبل"
              type="button"
              className="2xl:hidden text-dark-gray cursor-pointer"
            >
              <FaArrowRightLong size={20} />
            </button>
            <h1 className="text-lg font-semibold">تاریخچه سفارشات</h1>

            <button
              onClick={handleOpenSearch}
              aria-label="جستجو برای سفارش ها"
              className="cursor-pointer max-2xl:hidden"
            >
              <CiSearch size={25} />
            </button>
          </div>

          <form onSubmit={handleMobileSearchSubmit}>
            <OrderSearchInput
              inputValue={searchQuery}
              onChange={handleChangeSearchQuery}
            />
          </form>

          <ul className="flex items-center 2xl:gap-12 max-md:text-xs max-2xl:justify-between max-2xl:gap-6 max-md:gap-2 text-lg border-b pb-4 border-light-gray px-6 mt-4 max-2xl:mx-0 max-lg:text-sm">
            {summaryDetails.map((s) => {
              const selectedTab = s.query === activeTab;
              return (
                <li key={s.id}>
                  <button
                    onClick={() => handleUpdateQueryParam(s.query)}
                    className={`relative flex items-center gap-1 ${selectedTab ? "profile-tab" : "text-dark-gray translate-y-0"} cursor-pointer`}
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
            <div className="flex-1 min-h-0 -mt-8 max-md:text-sm">
              {ordersData?.count === 0 ? (
                <p className="flex flex-col items-center justify-center gap-5 p-20">
                  <EmptyNoteIcon />
                  <span className="text-darkest-gray">
                    {" "}
                    سفارشی در بخش «{activeTabDetail.label}» وجود ندارد
                  </span>
                </p>
              ) : (
                <ul
                  dir="ltr"
                  className="flex flex-col gap-4 max-2xl:gap-0 max-2xl:overflow-y-auto max-2xl:h-full 2xl:mt-8"
                >
                  {ordersData?.orders.map((o) => {
                    const discountPrice = calcOrderDiscount(o.items);

                    return (
                      <li
                        key={o._id}
                        className="max-2xl:not-last:border-b border-light-gray"
                      >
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
    </section>
  );
}

export default OrdersPage;
