import type { FooterProductFeature } from "@/types/footer";
import {
  MdLocalShipping,
  MdSupportAgent,
  MdOutlineAssignmentReturn,
  MdOutlinePayments,
} from "react-icons/md";

export const footerProductFeatures: FooterProductFeature[] = [
  {
    id: 1,
    title: "ارسال رایگان",
    label: "ارسال رایگان برای تمام سفارش‌های بالای ۲ میلیون تومان",
    icon: MdLocalShipping,
  },
  {
    id: 2,
    title: "پشتیبانی ۲۴ ساعته",
    label: "پشتیبانی آنلاین در تمام ساعات شبانه‌روز",
    icon: MdSupportAgent,
  },
  {
    id: 3,
    title: "بازگشت آسان کالا",
    label: "امکان بازگرداندن آسان کالا تا ۳۰ روز",
    icon: MdOutlineAssignmentReturn,
  },

  {
    id: 4,
    title: "پرداخت امن",
    label: "پردازش پرداخت با امنیت کامل (۱۰۰٪)",
    icon: MdOutlinePayments,
  },
];
