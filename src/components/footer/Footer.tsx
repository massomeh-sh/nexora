import FooterBody from "./FooterBody";
import FooterHeader from "./FooterHeader";
import nexoraImage from "../../assets/img/nexoraLogoImg.png";
import { paymentsLogo } from "@/constants/paymentsLogo";
import { Link } from "react-router";

function Footer() {
  return (
    <>
      <div className="min-h-[500px] flex flex-col">
        <div className="bg-footer-header px-36 max-lg:px-6">
          <FooterHeader />
        </div>
        <div className="bg-footer px-36 max-lg:px-6">
          <FooterBody />
        </div>
        <div className="bg-footer px-36 max-lg:px-6 flex items-center justify-between py-2 flex-1">
          <Link to="/">
            <img
              className="w-28 h-16 -mr-3 mb-3 object-contain"
              src={nexoraImage}
              alt="لوگوی سایت نکسورا"
            />
          </Link>
          <ul className="flex gap-2 justify-between items-center">
            {paymentsLogo.map((b) => (
              <li className="w-10 h-10" key={b}>
                <img src={b} alt={b} className="object-cover w-full h-full" />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="h-[calc(var(--mobile-nav-height)+var(--quick-add-height))] lg:h-[var(--quick-add-height)]" />{" "}
    </>
  );
}

export default Footer;
