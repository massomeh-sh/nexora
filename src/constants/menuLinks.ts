import type { NavItem } from "@/types/nav.types.ts";
import { FaBlogger } from "react-icons/fa";
import { HiUserGroup } from "react-icons/hi";
import { TbShieldCheck } from "react-icons/tb";
import { MdOutlineMail } from "react-icons/md";
import { FaQuestionCircle } from "react-icons/fa";

export const menuLinks: NavItem[] = [
  { id: "blog", label: "وبلاگ", href: "/weblog", icon: FaBlogger },
  { id: "about", label: "درباره ما", href: "/about-us", icon: HiUserGroup },
  {
    id: "contact",
    label: "ارتباط با ما",
    href: "/contact",
    icon: MdOutlineMail,
  },
  {
    id: "FAQ's",
    label: "پرسش و پاسخ",
    href: "/FAQ's",
    icon: FaQuestionCircle,
  },
  {
    id: "rules",
    label: "قوانین و مقررات",
    href: "/nexora-rules",
    icon: TbShieldCheck,
  },
];
