import type { AccountLink } from "@/types/account";
import { LuCircleUserRound } from "react-icons/lu";
import { IoLocationOutline } from "react-icons/io5";
import { AiOutlineSafety } from "react-icons/ai";
import { CiCreditCard1 } from "react-icons/ci";

export const accountLinks: AccountLink[] = [
  {
    id: 1,
    label: "اطلاعات فردی",
    icon: LuCircleUserRound,
    href: "/personal",
  },
  {
    id: 2,
    label: "آدرس ها",
    icon: IoLocationOutline,
    href: "/address",
  },
  {
    id: 3,
    label: "امنیت حساب کاربری",
    icon: AiOutlineSafety,
    href: "/security",
  },
  {
    id: 4,
    label: "مالی",
    icon: CiCreditCard1,
    href: "/financial",
  },
];
