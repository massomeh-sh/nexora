import type { NavItem } from "../types/nav.types.ts";
import { TbHome, TbShoppingCart } from "react-icons/tb";
import { FaBlogger } from "react-icons/fa";
import { HiUserGroup } from "react-icons/hi";
import { MdOutlineMail } from "react-icons/md";

export const navLinks: NavItem[] = [
  { id: "home", label: "خانه", href: "/", icon: TbHome },
  { id: "products", label: "محصولات", href: "/products", icon: TbShoppingCart },
  { id: "blogs", label: "وبلاگ", href: "/weblog", icon: FaBlogger },
  { id: "about", label: "درباره ما", href: "/about-us", icon: HiUserGroup },
  {
    id: "contact",
    label: "ارتباط با ما",
    href: "/contact",
    icon: MdOutlineMail,
  },
];
