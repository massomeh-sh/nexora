import type { FeedBackType } from "@/types/aboutUs";
import customer1 from "../assets/img/feedback1.avif";
import customer2 from "../assets/img/feedback2.avif";
import customer7 from "../assets/img/feedback7.jpg";
import customer4 from "../assets/img/feedback4.avif";
import customer5 from "../assets/img/feedback5.avif";
import customer6 from "../assets/img/feedback6.jpg";

export const feedbacks: FeedBackType[] = [
  {
    id: 1,
    image: customer1,
    name: "علی رضایی",
    feedback:
      "پیدا کردن محصول مورد نظرم خیلی راحت بود. دسته‌بندی‌ها مرتب هستن و جستجوی سایت هم سریع و کاربردیه.",
    date: "۱۴۰۴/۰۸/۱۲",
  },
  {
    id: 2,
    image: customer4,
    name: "سارا محمدی",
    feedback:
      "امکان مقایسه محصولات واقعاً کاربردیه. قبل از خرید می‌تونم مشخصات چند محصول رو کنار هم ببینم و راحت‌تر تصمیم بگیرم.",
    date: "۱۴۰۴/۰۸/۱۸",
  },
  {
    id: 3,
    image: customer6,
    name: "محمد احمدی",
    feedback:
      "طراحی سایت خیلی ساده و تمیزه. بدون اینکه بین صفحات مختلف سردرگم بشم، به محصولاتی که دنبالشون بودم دسترسی پیدا کردم.",
    date: "۱۴۰۴/۰۸/۲۳",
  },
  {
    id: 4,
    image: customer5,
    name: "نگار کریمی",
    feedback:
      "بخش علاقه‌مندی‌ها خیلی به دردم خورد. می‌تونم محصولاتی که دوست دارم ذخیره کنم و بعداً دوباره بررسی‌شون کنم.",
    date: "۱۴۰۴/۰۹/۰۲",
  },
  {
    id: 5,
    image: customer2,
    name: "امیرحسین مرادی",
    feedback:
      "استفاده از سایت با موبایل هم خیلی راحته. همه قسمت‌ها به‌خوبی نمایش داده می‌شن و تجربه کاربری خوبی داره.",
    date: "۱۴۰۴/۰۹/۰۹",
  },
  {
    id: 6,
    image: customer7,
    name: "امیر حسینی",
    feedback:
      "مدیریت سبد خرید خیلی ساده است و می‌تونم تعداد محصولات رو تغییر بدم یا مواردی رو که نمی‌خوام حذف کنم.",
    date: "۱۴۰۴/۰۹/۱۵",
  },
];
