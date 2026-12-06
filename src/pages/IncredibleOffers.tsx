import AllProducts from "@/components/product/AllProducts";
import MobileSortBar from "@/components/product/MobileSortBar";
import ProductsFilter from "@/components/product/ProductsFilter";
import ProductSkeleton from "@/components/product/ProductSkeleton";
import SortProducts from "@/components/product/SortProducts";
import { useGetAllProducts } from "@/hooks/useGetAllProducts";
import type { BreadCrumbsItem } from "@/types/breadCrumbsItem";
import BreadCrumbs from "@/UI/BreadCrumbs";
import { useSearchParams } from "react-router";
import mobileOfferBanner from "../assets/img/deal-offer-banner-blue-mobile.png";
import desktopOfferBanner from "../assets/img/deal-offer-banner-blue-desktop.png";

function IncredibleOffersPage() {
  const { data, isFetching } = useGetAllProducts({
    deals: true,
  });

  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") ?? "";

  const items: BreadCrumbsItem[] = [
    { label: "خانه", to: "/" },
    { label: "محصولات", to: "/products" },
    { label: "شگفت انگیز" },
  ];

  if (keyword) items.push({ label: `جستجو: ${keyword}` });

  return (
    <section className="flex flex-col max-md:bg-white max-md:-mx-6">
      <picture className="-mx-36 max-md:-mx-0 max-lg:-mx-6 -mt-8 mb-8 max-md:mb-2">
        <source srcSet={mobileOfferBanner} media="(max-width:767px)" />
        <source srcSet={desktopOfferBanner} />
        <img src={desktopOfferBanner} alt="بنری تبلیغاتی" />
      </picture>
      <div
        style={{ top: "var(--header-height, 0px)" }}
        className="max-md:sticky max-md:z-40 max-md:shadow-[0_4px_6px_-2px_rgba(0,0,0,0.1)]"
      >
        <BreadCrumbs className="max-md:bg-white max-md:px-6" items={items} />
        <MobileSortBar isFetching={isFetching} numProducts={data?.total} />
      </div>
      <div className="grid grid-cols-[20%_1fr] max-2xl:grid-cols-1 gap-6">
        <ProductsFilter />
        <div className="flex flex-col gap-4">
          <SortProducts numProducts={data?.total} />
          {isFetching ? (
            <ProductSkeleton />
          ) : (
            data && <AllProducts responseData={data} />
          )}
        </div>
      </div>
    </section>
  );
}

export default IncredibleOffersPage;
