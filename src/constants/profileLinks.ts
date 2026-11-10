import type { ProfileLink } from "@/types/profileTypes";
import { IoBagOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { FaRegComment } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa6";
import { RiHome4Line } from "react-icons/ri";
import { TbLocation } from "react-icons/tb";
import { MdOutlineNotificationsNone } from "react-icons/md";
import { FaRegClock } from "react-icons/fa";

export const profileLinks: ProfileLink[] = [
  {
    id: 1,
    label: "خلاصه فعالیت ها",
    icon: RiHome4Line,
    href: "/profile",
    end: true,
  },
  { id: 2, label: "سفارش ها", icon: IoBagOutline, href: "/profile/orders" },
  { id: 3, label: "لیست ها ی من", icon: FaRegHeart, href: "/profile/lists" },
  {
    id: 4,
    label: "دیدگاه ها و پرسش ها",
    icon: FaRegComment,
    href: "/profile/comments",
  },
  {
    id: 5,
    label: "آدرس ها",
    icon: TbLocation,
    href: "/profile/addresses",
  },
  {
    id: 6,
    label: "پیام ها",
    icon: MdOutlineNotificationsNone,
    href: "/profile/notifications",
  },
  {
    id: 7,
    label: "بازدید های اخیر",
    icon: FaRegClock,
    href: "/profile/user-history",
  },
  { id: 8, label: "اطلاعات حساب کاربری", icon: FaRegUser, href: "/personal" },
];
