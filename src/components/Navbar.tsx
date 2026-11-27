import { type JSX, useEffect, useMemo, useState } from "react";
import { navLinks } from "../constants/navLinks.ts";
import { NavLink, redirect, useNavigate } from "react-router";
import CategoriesContainer from "./category-dropdown/CategoriesContainer.tsx";
import { IoMenu } from "react-icons/io5";
import { FaLocationDot } from "react-icons/fa6";
import { useQuery } from "@tanstack/react-query";
import { profileGetAddressesOptions } from "@/api/profileQueries.ts";
import { CiLocationOn } from "react-icons/ci";
import { useDispatch } from "react-redux";
import { setStep } from "@/store/ui/addressDraftSlice.ts";
import { showModal } from "@/store/ui/uiSlice.ts";
import { useAppSelector } from "@/hooks/useAppSelector.ts";

function Navbar(): JSX.Element {
  const [showNav, setShowNav] = useState(true);
  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);
  const [showCategory, setShowCategory] = useState(false);
  const { data } = useQuery({
    ...profileGetAddressesOptions(),
    enabled: isAuthenticated,
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const addressesData = data;
  const selectedAddress = useMemo(() => {
    return addressesData?.addresses.find((a) => a.isDefault === true)
      ?.addressName;
  }, [addressesData?.addresses]);

  const userHaveAddress = addressesData?.addresses
    ? addressesData.addresses.length > 0
    : false;

  useEffect(() => {
    let lastScroll = window.scrollY;
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll > lastScroll && currentScroll >= 50) {
        setShowNav(false);
        setShowCategory(false);
      } else {
        setShowNav(true);
      }
      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleAddress = () => {
    if (!isAuthenticated) {
      return navigate("/auth");
    }

    if (userHaveAddress) {
      navigate("/profile/addresses");
    } else {
      dispatch(showModal("addAddress"));
      dispatch(setStep("map"));
    }
  };

  return (
    <>
      {showCategory && showNav && (
        <div className="fixed inset-0 bg-black/20"></div>
      )}
      <nav
        aria-label="منوی اصلی"
        className={`relative bg-white px-32 border-b border-light-gray shadow-sm transition-all duration-500 ease-in-out ${showNav ? "translate-y-0" : "-translate-y-full"} max-lg:hidden`}
      >
        <div
          className={`flex items-center justify-start gap-10 max-2xl:gap-4 h-12 transition-all duration-1000 ${showNav ? "translate-y-0" : "-translate-y-full"}`}
        >
          <div
            className={`w-fit h-full flex items-center mr-4 justify-center relative after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-0 after:bg-primary-blue after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full ${showCategory && "after:w-full"}`}
            onMouseLeave={() => {
              setShowCategory(false);
            }}
          >
            <div>
              <button
                aria-expanded={showCategory}
                onMouseEnter={() => setShowCategory(true)}
                className={`text-lg max-2xl:text-sm font-medium cursor-pointer flex items-center gap-2`}
              >
                <IoMenu />
                <span>دسته بندی کالاها</span>
              </button>
            </div>
            {showNav && showCategory && <CategoriesContainer />}
          </div>
          <span className="text-light-gray font-bold">|</span>
          <ul className="flex gap-15 max-2xl:gap-7 text-dark-gray max-2xl:text-[16px] h-full items-center">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id} className={`h-full`}>
                  <NavLink
                    className={({ isActive }) =>
                      `h-full flex items-center h-full justify-center relative gap-2 after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:bg-primary-blue after:transition-all after:duration-300 text-[#6a7282] hover:after:w-full ${isActive ? "after:w-full" : ""}`
                    }
                    to={item.href}
                  >
                    <Icon className="text-2xl max-2xl:text-lg" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
          <div className="mr-auto">
            <button
              onClick={handleAddress}
              aria-label={
                userHaveAddress ? "مشاهده یا ویرایش آدرس" : "انتخاب آدرس"
              }
              type="button"
              className={`flex items-center gap-1 ${userHaveAddress ? "flex-wrap" : "bg-red-50 text-orange-400 rounded-full px-2 py-2"} text-sm max-2xl:text-xs cursor-pointer`}
            >
              {userHaveAddress ? (
                <CiLocationOn size={18} />
              ) : (
                <FaLocationDot size={15} />
              )}
              <span>{userHaveAddress ? selectedAddress : "انتخاب آدرس"}</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
