import { profileGetMeOption } from "@/api/profileQueries";
import { profileLinks } from "@/constants/profileLinks";
import { useQuery } from "@tanstack/react-query";
import { FiEdit3 } from "react-icons/fi";
import { Link, NavLink, Outlet } from "react-router";
import { IoExitOutline } from "react-icons/io5";
import { useDispatch } from "react-redux";
import { phoneNumberFormatter } from "@/utils/phoneNumberFormatter";
import BreadCrumbs from "@/UI/BreadCrumbs";
import type { BreadCrumbsItem } from "@/types/breadCrumbsItem";
import { showConfirmationModal } from "@/store/ui/uiSlice";

const dividerClass =
  "relative not-last:after:absolute not-last:after:bottom-0 not-last:after:inset-x-6 not-last:after:h-px not-last:after:bg-light-gray";

function ProfileLayoutPage() {
  const { data } = useQuery(profileGetMeOption());
  const dispatch = useDispatch();

  const user = data?.user;

  const breadCrumbsItems: BreadCrumbsItem[] = [
    { label: "خانه", to: "/" },
    { label: "پنل کاربری" },
  ];

  return (
    <section className="max-2xl-mx-36 max-2xl:-my-8 max-lg:-mx-6">
      <BreadCrumbs items={breadCrumbsItems} className="max-2xl:hidden" />
      <div className="grid grid-cols-[30%_1fr] 2xl:gap-6 max-2xl:bg-white max-2xl:grid-cols-1">
        <aside className="bg-white rounded-lg 2xl:sticky md:top-40 max-2xl:top-30 self-start max-2xl:order-2 max-lg:pb-19">
          <ul className="flex flex-col w-full">
            <li
              className={`flex items-center justify-between px-8 py-6 ${dividerClass} max-2xl:-mt-6`}
            >
              <p className="flex flex-col">
                <span className="font-semibold">{user?.name}</span>
                <span className="text-dark-gray">
                  {phoneNumberFormatter(user?.phone ?? null)}
                </span>
              </p>
              <Link
                to="/personal"
                aria-label="ویرایش اطلاعات"
                className="text-primary-blue"
              >
                <FiEdit3 size={20} />
              </Link>
            </li>
            {profileLinks.map((l) => {
              const Icon = l.icon;

              return (
                <li key={l.id} aria-label={l.label} className={dividerClass}>
                  <NavLink
                    to={l.href}
                    end={l.end}
                    className={({ isActive }) =>
                      `flex items-center gap-4 px-8 py-5 transition-colors ${isActive ? "text-primary-blue bg-blue-50" : "hover:bg-blue-50 hover:text-primary-blue"}`
                    }
                  >
                    <Icon className="text-2xl" />
                    <span className="font-semibold">{l.label}</span>
                  </NavLink>
                </li>
              );
            })}
            <li className={dividerClass}>
              <button
                onClick={() => dispatch(showConfirmationModal("logout"))}
                aria-label="خروج از حساب کاربری"
                type="button"
                className="flex w-full items-center gap-4 px-8 py-5 cursor-pointer transition-colors hover:bg-red-50 hover:text-red-600"
              >
                <IoExitOutline size={28} />
                <span className="font-semibold">خروج از حساب کاربری</span>
              </button>
            </li>
          </ul>
        </aside>
        <div className="bg-white p-6 rounded-lg h-fit">
          <Outlet />
        </div>
      </div>
    </section>
  );
}

export default ProfileLayoutPage;
