import { profileGetMeOption } from "@/api/profileQueries";
import { profileLinks } from "@/constants/profileLinks";
import { useQuery } from "@tanstack/react-query";
import { FiEdit3 } from "react-icons/fi";
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import { IoExitOutline } from "react-icons/io5";
import { toast } from "sonner";
import { useEffect } from "react";
import { useLogout } from "@/hooks/useLogout";
import { useDispatch } from "react-redux";
import { clearCartAtStore } from "@/store/cart/cartSlice";
import { clearUser } from "@/store/user/userSlice";
import { clearLocalWishlist } from "@/store/wishlist/wishlistSlice";
import { ApiError } from "@/api/apiClient";
import { phoneNumberFormatter } from "@/utils/phoneNumberFormatter";
import BreadCrumbs from "@/UI/BreadCrumbs";
import type { BreadCrumbsItem } from "@/types/breadCrumbsItem";

const dividerClass =
  "relative not-last:after:absolute not-last:after:bottom-0 not-last:after:inset-x-6 not-last:after:h-px not-last:after:bg-light-gray";

function ProfileLayoutPage() {
  const { data, error, isError } = useQuery(profileGetMeOption());
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { mutateAsync } = useLogout();

  useEffect(() => {
    if (isError) {
      toast.error(error.message);
    }
  }, [isError, error]);

  if (isError) return null;

  const user = data?.user;

  const handleLogoutUser = () => {
    try {
      mutateAsync();
      dispatch(clearCartAtStore());
      dispatch(clearUser());
      dispatch(clearLocalWishlist());

      navigate("/", { replace: true });
    } catch (error) {
      const errorMessage =
        error instanceof ApiError ? error.message : "خطایی رخ داد";
      toast.error(errorMessage);
    }
  };

  const breadCrumbsItems: BreadCrumbsItem[] = [
    { label: "خانه", to: "/" },
    { label: "پنل کاربری" },
  ];

  return (
    <section className="max-md:-mt-6">
      <BreadCrumbs items={breadCrumbsItems} />
      <div className="grid grid-cols-[30%_1fr] gap-6">
        <aside className="bg-white rounded-lg sticky top-40 self-start">
          <ul className="flex flex-col w-full">
            <li
              className={`flex items-center justify-between px-8 py-6 ${dividerClass}`}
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
                onClick={handleLogoutUser}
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
