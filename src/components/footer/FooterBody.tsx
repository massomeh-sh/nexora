import { HiOutlineMail } from "react-icons/hi";
import {
  FaHeadset,
  FaLocationDot,
  FaInstagram,
  FaTelegram,
  FaXTwitter,
  FaPinterestP,
} from "react-icons/fa6";
import { footerLinks } from "@/constants/footerLinks";
import { Link } from "react-router";
import GooglePlay from "../../assets/icons/google-play.svg?react";
import AppStore from "../../assets/icons/app-store.svg?react";

const sosialLinksClassName = "not-last:border-l border-light-gray px-2";

function FooterBody() {
  return (
    <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_2fr] max-2xl:grid-cols-3 gap-10 py-8 justify-center text-gray-500 text-sm max-md:text-xs border-b border-gray-400">
      <ul className="flex flex-col gap-3 max-md:col-span-2">
        <li className="text-white text-lg max-md:text-sm pb-1">
          راه های ارتباطی
        </li>
        <li className="text-primary-blue text-lg max-md:text-sm">
          <a href="tel:+989930000000" className="flex items-center gap-1">
            <FaHeadset size={25} />
            <span>989930000000+</span>
          </a>
        </li>
        <li>
          <a className="flex items-center gap-1">
            <FaLocationDot size={20} />
            <span>
              تهران، خیابان ولیعصر، بالاتر از میدان ونک، خیابان نیلوفر، پلاک ۱۲
            </span>
          </a>
        </li>
        <li>
          <a
            href="mailto:thisisnexora@gmail.com"
            className="flex items-center gap-1"
          >
            <HiOutlineMail size={18} />
            <span>thisisnexora@gmail.com</span>
          </a>
        </li>
        <li className="flex items-center gap-1">
          <span>همراه ما باشید:</span>
          <div className="flex items-center *:hover:text-white">
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              aria-label="Telegram"
              className={sosialLinksClassName}
            >
              <FaTelegram />
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className={sosialLinksClassName}
            >
              <FaXTwitter />
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className={sosialLinksClassName}
            >
              <FaPinterestP />
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className={sosialLinksClassName}
            >
              <FaInstagram />
            </a>
          </div>
        </li>
      </ul>
      {footerLinks.map((col) => (
        <ul key={col.title} className="flex flex-col gap-3">
          <li className="text-white text-lg max-md:text-sm pb-1">
            {col.title}
          </li>
          {col.links.map((l) => (
            <li
              key={l.label}
              className="underline-reveal footer-underline-reveal w-fit"
            >
              <Link to={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
      ))}
      <ul className="flex flex-col gap-3 max-md:col-span-2">
        <li className="text-white text-lg max-md:text-sm pb-2">
          فروشگاه نکسورا
        </li>
        <li>خرید آسان با نکساورا</li>
        <li>تجربه خریدی آسان‌تر</li>
        <li>نکساورا همیشه همراه شما</li>
        <li className="flex gap-3">
          <a
            href="https://play.google.com/store/apps"
            target="_blank"
            className="block w-25"
          >
            <GooglePlay className="w-full h-auto" />
          </a>
          <a
            href="https://www.apple.com/in/app-store/"
            target="_blank"
            className="block w-25"
          >
            <AppStore className="w-full h-auto" />
          </a>
        </li>
      </ul>
    </div>
  );
}

export default FooterBody;
