import { IoBagOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { FaRegComment } from "react-icons/fa";
import { TbLocation } from "react-icons/tb";
import type { ProfileLink } from "@/types/profileTypes";

export const dashboardDropdown: ProfileLink[] = [
  {
    id: 1,
    label: "سفارش ها",
    icon: IoBagOutline,
    href: "/profile/orders",
  },
  {
    id: 2,
    label: "آدرس ها",
    icon: TbLocation,
    href: "/profile/addresses",
  },
  {
    id: 3,
    label: "لیست ها",
    icon: FaRegHeart,
    href: "/profile/lists",
  },
  {
    id: 4,
    label: "دیدگاه ها و پرسش ها",
    icon: FaRegComment,
    href: "/profile/comments",
  },
  //   {
  //     id:5,
  //     label:"خروج از حساب کاربری",
  //     icon:
  //   }
];
