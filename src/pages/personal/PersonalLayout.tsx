import AddAddressModal from "@/components/address/AddAddressModal";
import EditPersonalInfoModal from "@/components/user/EditPersonalInfoModal";
import LogoutConfirmationModal from "@/components/user/LogoutConfirmationModal";
import { accountLinks } from "@/constants/accountLinks";
import type { JSX } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { NavLink, Outlet, useNavigate } from "react-router";

function PersonlLayoutPage(): JSX.Element {
  const navigate = useNavigate();

  return (
    <section className="bg-white min-h-screen px-36 py-8 max-lg:px-6 flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button
          aria-label="بازگشت به عقب"
          onClick={() => navigate(-1)}
          className="cursor-pointer"
        >
          <FaArrowRight size={20} />
        </button>
        <h1 className="text-2xl">حساب کاربری</h1>
        <p className="italic text-primary-blue text-2xl font-semibold mr-1">
          نکسورا
        </p>
      </div>
      <div className="grid grid-cols-[25%_1fr] gap-6">
        <ul className="sticky top-20 h-fit border border-light-gray rounded-lg p-2 text-lg">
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
        <div className="flex flex-col border border-light-gray rounded-lg p-6">
          <Outlet />
        </div>
      </div>
      <AddAddressModal />
      <EditPersonalInfoModal />
      <LogoutConfirmationModal />
    </section>
  );
}

export default PersonlLayoutPage;
