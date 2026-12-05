import { type JSX } from "react";
import ProductImageSlider from "../components/ProductImageSlider.tsx";
import AmazingOffers from "../components/amazingOffers/AmazingOffers.tsx";
import CategoryBox from "../components/main-category/CategoryBox.tsx";
import BannersContainer from "@/components/BannersContainer.tsx";
import { BANNERS } from "@/constants/banners.ts";
import ProductShelf from "@/components/productShelf/ProductShelf.tsx";
import { useMediaQuery } from "@/hooks/useMediaQuery.ts";

function HomePage(): JSX.Element {
  const isMobile = useMediaQuery("(max-width:767px)");

  const banners1 = isMobile ? BANNERS.slice(0, 2) : BANNERS.slice(0, 4);
  const banners2 = isMobile ? BANNERS.slice(4, 6) : BANNERS.slice(4, 8);

  return (
    <section>
      <div className="-mx-36 max-lg:-mx-6 -my-8 pb-8">
        <ProductImageSlider />
      </div>
      <main className="flex flex-col gap-8">
        <CategoryBox />
        <AmazingOffers />
        <BannersContainer className="grid-cols-4" banners={banners1} />
        <ProductShelf
          title="لپ‌تاپ"
          subtitle="جدیدترین لپ‌تاپ‌ها"
          category="لپ-تاپ"
        />

        <BannersContainer className="grid-cols-4" banners={banners2} />

        <ProductShelf
          title="گوشی موبایل"
          subtitle="محبوب‌ترین گوشی‌های موبایل"
          category="گوشی-موبایل"
        />

        <ProductShelf
          title="مد و پوشاک"
          subtitle="داغ ترین چند ساعت گذشته"
          category="مد-پوشاک"
        />
      </main>
    </section>
  );
}

export default HomePage;
