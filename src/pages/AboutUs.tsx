import type { BreadCrumbsItem } from "@/types/breadCrumbsItem";
import BreadCrumbs from "@/UI/BreadCrumbs";
import headerImg from "../assets/img/company.jpeg";
import { useEffect, useRef, useState } from "react";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";
import FeedBackContainer from "@/components/about-us/FeedBackContainer";
import GalleryCarousel from "@/components/about-us/GalleryCarousel";
import { feedbacks } from "@/constants/feedbacks";
import type { SwiperDirection } from "@/types/aboutUs";

const breadCrumbsItems: BreadCrumbsItem[] = [
  { label: "خانه", to: "/" },
  { label: "درباره ما" },
];

function AboutUsPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<SwiperDirection | null>(null);
  const isTransitioning = useRef(false);

  useEffect(() => {
    if (direction === null) {
      isTransitioning.current = false;
    }
  }, [direction]);

  const handleNext = () => {
    if (isTransitioning.current || direction !== null) return;
    if (feedbacks.length < 2) return;

    isTransitioning.current = true;
    setDirection("next");
  };

  const handlePrev = () => {
    if (isTransitioning.current || direction !== null) return;
    if (feedbacks.length < 2) return;

    isTransitioning.current = true;
    setDirection("prev");
  };

  const handleAnimationEnd = () => {
    console.log("Animation completed:", direction);
    if (!isTransitioning.current) return;
    if (direction === null) return;

    setActiveIndex((prev) => {
      if (direction === "next") {
        return (prev + 1) % feedbacks.length;
      }

      return (prev - 1 + feedbacks.length) % feedbacks.length;
    });

    setDirection(null);
  };

  return (
    <section className="flex flex-col max-md:bg-white max-md:-mx-6 max-md:-my-8 relative max-lg:px-0 -mx-36">
      <BreadCrumbs
        items={breadCrumbsItems}
        className="max-lg:px-6 px-36 max-md:px-6"
      />
      <div className="bg-white flex flex-col gap-12 max-md:gap-6 px-36 max-md:px-6 py-8 max-md:pt-0">
        <div className="flex items-center max-md:flex-col gap-30 max-md:gap-4 max-md:w-full">
          <h1 className="text-5xl max-md:self-start max-md:text-3xl shrink-0 text-blue-950 font-semibold">
            درباره نکسورا
          </h1>
          <p className="text-[16px] max-md:text-sm text-dark-gray leading-6">
            در نکسورا باور داریم خرید اینترنتی باید ساده، سریع و لذت‌بخش باشد.
            هدف ما فراهم کردن فضایی مدرن و کاربردی است تا بتوانید محصولات مورد
            نیاز خود را به‌راحتی پیدا کنید و با اطمینان بیشتری انتخاب کنید. از
            جستجو و بررسی محصولات گرفته تا مقایسه گزینه‌های مختلف و مدیریت سبد
            خرید و علاقه‌مندی‌ها، تمام امکانات نکسورا با هدف بهبود تجربه خرید
            شما طراحی شده‌اند. ما تلاش می‌کنیم با ارائه محیطی منظم، طراحی
            کاربرپسند و امکانات کاربردی، مسیر خرید آنلاین را برای شما آسان‌تر
            کنیم. در نکسورا، تجربه یک خرید راحت تنها چند کلیک با شما فاصله دارد.
          </p>
        </div>
        <div className="h-[550px] max-md:w-xs max-md:h-[150px] z-10">
          <img
            src={headerImg}
            alt="عکسی از کارمندان شرکت"
            className="object-cover w-full h-full rounded-2xl"
          />
        </div>
      </div>
      <div className="bg-darkest-gray px-36 max-md:px-6 py-8 flex items-center justify-between max-md:flex-col gap-14 max-md:gap-6 -mt-30 pt-35 max-md:pt-30 pb-15 max-md:pb-10 text-white">
        <div className="flex flex-col gap-2 max-md:gap-1">
          <h2 className="text-lg">تجربه‌ای بهتر از خرید اینترنتی</h2>
          <p className="text-sm text-gray-400 leading-6">
            نکسورا با هدف ساده‌تر کردن فرآیند خرید آنلاین طراحی شده است. با
            محیطی منظم، دسته‌بندی‌های کاربردی و دسترسی آسان به محصولات،
            می‌توانید سریع‌تر محصول مورد نظر خود را پیدا کنید.
          </p>
        </div>
        <div className="flex flex-col gap-2 max-md:gap-1">
          <h2 className="text-lg">انتخابی آگاهانه‌تر، خریدی مطمئن‌تر</h2>
          <p className="text-sm text-gray-400 leading-6">
            ما معتقدیم داشتن اطلاعات و گزینه‌های متنوع، به تصمیم‌گیری بهتر کمک
            می‌کند. به همین دلیل امکاناتی مانند جستجو، فیلتر و مقایسه محصولات را
            فراهم کرده‌ایم تا بتوانید انتخاب مناسب‌تری داشته باشید.
          </p>
        </div>
        <div className="flex flex-col gap-2 max-md:gap-1">
          <h2 className="text-lg">همراه شما در تمام مراحل خرید</h2>
          <p className="text-sm text-gray-400 leading-6">
            از مشاهده و بررسی محصولات تا افزودن آن‌ها به سبد خرید و ثبت سفارش،
            تمام بخش‌های نکسورا با تمرکز بر سادگی و راحتی شما طراحی شده‌اند تا
            تجربه‌ای روان در موبایل و دسکتاپ داشته باشید.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-12 max-md:gap-8 bg-white px-36 max-md:px-6 py-10 max-md:py-5 w-full">
        <div className="flex flex-col gap-2 items-center justify-center">
          <h2 className="text-3xl max-md:text-2xl text-center font-semibold">
            تیم سازنده نکسورا
          </h2>
          <p className="text-center max-md:text-sm leading-6 text-dark-gray max-w-4xl">
            نکسورا حاصل تلاش و خلاقیت در طراحی و توسعه یک تجربه خرید اینترنتی
            مدرن است. در این مسیر، از طراحی رابط کاربری تا پیاده‌سازی امکانات
            فروشگاه، تمام جزئیات با هدف ایجاد تجربه‌ای ساده و کاربردی شکل
            گرفته‌اند.
          </p>
        </div>
        <GalleryCarousel />
      </div>
      <div className="grid grid-cols-[1fr_2fr] max-md:grid-cols-1 gap-12 px-36 max-md:px-6 pt-20 max-md:pt-0 overflow-hidden">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl max-md:text-2xl font-semibold">نظرات</h2>
          <p className="text-dark-gray max-md:text-sm leading-6">
            یک تجربه خرید خوب از سادگی، دسترسی آسان و انتخاب درست آغاز می‌شود.
            ما در نکسورا تلاش می‌کنیم با فراهم کردن امکانات کاربردی و محیطی
            کاربرپسند، تجربه‌ای رضایت‌بخش از خرید اینترنتی برای شما ایجاد کنیم.
          </p>
          <div className="flex item-center gap-3 mt-8 *:bg-white *:p-2 *:rounded-full *:cursor-pointer *:hover:bg-primary-blue *:hover:text-white *:transition-colors *:duration-300 max-md:hidden">
            <button
              onClick={handleNext}
              disabled={direction !== null || feedbacks.length < 2}
              type="button"
              className="disabled:opacity-50"
            >
              <AiOutlineRight size={20} />
            </button>
            <button
              onClick={handlePrev}
              disabled={direction !== null || feedbacks.length < 2}
              type="button"
              className="disabled:opacity-50"
            >
              <AiOutlineLeft size={20} />
            </button>
          </div>
        </div>

        <FeedBackContainer
          activeIndex={activeIndex}
          direction={direction}
          onNext={handleNext}
          onPrev={handlePrev}
          onAnimatedEnd={handleAnimationEnd}
        />
      </div>
    </section>
  );
}

export default AboutUsPage;
