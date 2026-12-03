import { href } from "react-router";

export const footerLinks = [
  {
    title: "اطلاعات",
    links: [
      { label: "صفحه اصلی", href: "/" },
      { label: "دسته‌بندی محصولات", href: "/categories" },
      { label: "علاقه مندی", href: "/wishlist" },
      { label: "سبد خرید", href: "/cart" },
      { label: "شگفت انگیز", href: "/incredible-offers" },
      { label: "مقایسه", href: "/compare" },
      { label: "پیشخوان", href: "profile" },
      { label: "اطلاعات شخصی", href: "personal" },
    ],
  },
  {
    title: "خدمات ما",
    links: [
      { label: "موبایل", href: "/products?category=گوشی-موبایل" },
      { label: "تلویزیون", href: "/products?category=تلویزیون" },
      { label: "لوازم خانگی", href: "/products?category=خانه-آشپزخانه" },
      { label: "مد و پوشاک", href: "/products?category=مد-پوشاک" },
      { label: "لپ‌تاپ", href: "/products?category=لپ تاپ" },
    ],
  },
  {
    title: "حساب کاربری",
    links: [
      { label: "حساب کاربری من", href: "/profile" },
      { label: "سفارش های من", href: "/profile/orders" },
      { label: "علاقه مندی های من", href: "/profile/lists" },
      { label: "ثبت سفارش", href: "/checkout" },
      { label: "پیگیری سفارش", href: "orders" },
    ],
  },
  {
    title: " در حال توسعه",
    links: [
      { label: "درباره ما", href: "/about-us" },
      { label: "ارتباط با ما", href: "/contact" },
      { label: "پرسش و پاسخ", href: "/FAQ's" },
      { label: "قوانین و مقررات", href: "/nexora-rules" },
      { label: "وبلاگ", href: "/weblog" },
    ],
  },
];
