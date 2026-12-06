import AddAddressModal from "@/components/address/AddAddressModal";
import EditPersonalInfoModal from "@/components/user/EditPersonalInfoModal";
import EditProfileBottomSheet from "@/components/user/EditProfileBottomSheet";
import LogoutConfirmationModal from "@/components/user/LogoutConfirmationModal";
import { accountLinks } from "@/constants/accountLinks";
import type { JSX } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { NavLink, Outlet, useNavigate } from "react-router";

function PersonlLayoutPage(): JSX.Element {
  const navigate = useNavigate();

  return (
    <section className="bg-white min-h-screen px-36 py-8 max-2xl:px-0 max-2xl:py-4 flex flex-col gap-6">
      <div className="flex items-center gap-2 max-2xl:px-6">
        <button
          aria-label="بازگشت به عقب"
          onClick={() => navigate(-1)}
          className="cursor-pointer"
        >
          <FaArrowRight size={20} />
        </button>
        <h1 className="text-2xl max-2xl:text-lg">حساب کاربری</h1>
        <p className="italic text-primary-blue text-2xl font-semibold mr-1">
          نکسورا
        </p>
      </div>
      <div className="grid grid-cols-[25%_1fr] max-2xl:flex max-2xl:flex-col gap-6">
        <ul className="sticky top-20 h-fit border border-light-gray rounded-lg p-2 text-lg max-2xl:hidden">
          {accountLinks.map((l) => {
            const Icon = l.icon;

            return (
              <li key={l.id} aria-label={l.label}>
                <NavLink
                  to={l.href}
                  end={l.end}
                  className={({ isActive }) =>
                    `flex items-center gap-4 p-4 transition-colors rounded-lg ${isActive ? "text-black bg-gray-50" : " hover:bg-gray-50 text-dark-gray"}`
                  }
                >
                  <Icon className="text-2xl" />
                  <span>{l.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        <ul className="2xl:hidden flex justify-between items-center border-b border-light-gray px-6 max-md:text-xs">
          {accountLinks.map((l) => (
            <li
              key={l.id}
              aria-label={l.label}
              className="relative max-md:min-w-18 min-w-25 text-center shrink-0 pb-2"
            >
              <NavLink
                to={l.href}
                className={({ isActive }) =>
                  `${isActive ? "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:w-full after:bg-black after:rounded-t" : ""}`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="flex flex-col 2xl:border 2xl:border-light-gray 2xl:rounded-lg p-6">
          <Outlet />
        </div>
      </div>
      <AddAddressModal />
      <EditPersonalInfoModal />
      <LogoutConfirmationModal />
      <EditProfileBottomSheet />
    </section>
  );
}

export default PersonlLayoutPage;
