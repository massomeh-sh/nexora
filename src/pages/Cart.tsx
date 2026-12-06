import { type JSX, useState } from "react";
import { Link } from "react-router";
import { useAppSelector } from "../hooks/useAppSelector.ts";
import CartPageCard from "../components/cart/CartPageCard.tsx";
import { useClearCart } from "../hooks/useClearCart.ts";
import { useDispatch } from "react-redux";
import {
  clearLocalCart,
  getItemVariantId,
  selectedCartSubTotal,
} from "../store/cart/cartSlice.ts";
import EmptyCartAndWishlist from "../UI/EmptyCartAndWishlist.tsx";
import emptyCart from "../assets/icons/empty-cart-page.svg";
import { priceFormatter } from "@/utils/priceFormatter.ts";
import BreadCrumbs from "@/UI/BreadCrumbs.tsx";
import type { BreadCrumbsItem } from "@/types/breadCrumbsItem.ts";
import { HiOutlineExclamationCircle } from "react-icons/hi2";
import useClickOutside from "@/hooks/useClickOutside.ts";
import TowHearts from "../assets/icons/tow-hearts.svg?react";

function CartPage(): JSX.Element {
  const [showDropdown, setShowDropDown] = useState<boolean>(false);
  const menuRef = useClickOutside(() => setShowDropDown(false));
  const cart = useAppSelector((state) => state.cart);
  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);
  const dispatch = useDispatch();

  const cartItems =
    (isAuthenticated ? cart?.cart?.items : cart.localItems) ?? [];
  const subTotal = useAppSelector(selectedCartSubTotal);

  const { mutate: mutateClearCart } = useClearCart();

  const items: BreadCrumbsItem[] = [
    { label: "خانه", to: "/" },
    { label: "سبد خرید" },
  ];

  const handleClearCart = () => {
    if (isAuthenticated) {
      mutateClearCart();
    } else {
      dispatch(clearLocalCart());
    }
    setShowDropDown(false);
  };

  return (
    <section className="max-md:-mt-6">
      <BreadCrumbs items={items} />

      <div className="flex items-start max-2xl:flex-col gap-6">
        <div className="bg-white rounded-lg border border-gray-300 p-8 w-full">
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-3">
              <p className="font-semibold text-lg">سبد خرید</p>
              {cartItems.length > 0 && (
                <p className="text-sm text-dark-gray flex items-center justify-center gap-1">
                  <span>{cartItems?.length}</span>
                  <span className="mt-0.5">کالا</span>
                </p>
              )}
            </div>
            <div
              ref={menuRef}
              dir="ltr"
              className="relative flex items-center gap-3"
            >
              {cartItems.length > 0 && (
                <button
                  onClick={() => setShowDropDown(true)}
                  className="cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#000000"
                    width="20"
                    height="20"
                    viewBox="0 0 32 32"
                    enableBackground="new 0 0 32 32"
                    id="Glyph"
                    version="1.1"
                  >
                    <path
                      d="M13,16c0,1.654,1.346,3,3,3s3-1.346,3-3s-1.346-3-3-3S13,14.346,13,16z"
                      id="XMLID_294_"
                    />
                    <path
                      d="M13,26c0,1.654,1.346,3,3,3s3-1.346,3-3s-1.346-3-3-3S13,24.346,13,26z"
                      id="XMLID_295_"
                    />
                    <path
                      d="M13,6c0,1.654,1.346,3,3,3s3-1.346,3-3s-1.346-3-3-3S13,4.346,13,6z"
                      id="XMLID_297_"
                    />
                  </svg>
                </button>
              )}
              <Link to="/wishlist">
                <TowHearts />
              </Link>
              {showDropdown && (
                <ul
                  dir="rtl"
                  className="bg-white py-3 max-md:py-2 mt-1.5 absolute top-full left-0 w-xs max-sm:w-32 rounded-lg shadow-[0_0_5px_rgba(0,0,0,0.4)]"
                >
                  <li className="text-sm">
                    <button
                      onClick={handleClearCart}
                      className="flex gap-4 items-center cursor-pointer w-full px-4 py-2 max-md:px-2 max-md:py-0.5  hover:bg-light-gray"
                    >
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 24 24"
                        height="1.2em"
                        width="1.2em"
                        xmlns="http://www.w3.org/2000/svg"
                        className="__web-inspector-hide-shortcut__"
                      >
                        <path d="M17 6H22V8H20V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V8H2V6H7V3C7 2.44772 7.44772 2 8 2H16C16.5523 2 17 2.44772 17 3V6ZM18 8H6V20H18V8ZM9 11H11V17H9V11ZM13 11H15V17H13V11ZM9 4V6H15V4H9Z"></path>
                      </svg>
                      <span>حذف همه</span>
                    </button>
                  </li>
                </ul>
              )}
            </div>
          </div>
          {!cartItems ||
            (cartItems.length === 0 && (
              <EmptyCartAndWishlist
                image={emptyCart}
                description="لیست محصولات سبد خرید شما خالی است."
                title="سبد خرید خالی است"
              />
            ))}
          {cartItems.length > 0 && (
            <ul className="flex flex-col gap-5 mt-15">
              {cartItems.map((item) => (
                <li
                  key={`${item.product._id}-${getItemVariantId(item) ?? "no-variant"}`}
                  className="not-last:border-b not-last:pb-5 not-last:border-light-gray not-last:border-dashed"
                >
                  <CartPageCard cartItem={item} />
                </li>
              ))}
            </ul>
          )}
        </div>
        {cartItems.length > 0 && subTotal && (
          <div className="2xl:sticky 2xl:top-[140px] flex flex-col gap-8 bg-white 2xl:w-3/5 border border-gray-300 rounded-lg p-8 h-fit max-2xl:w-full">
            <h2 className="text-lg font-semibold">جزعیات پرداخت</h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between text-dark-gray flex-wrap">
                <div className="flex items-center gap-2 max-md:text-sm">
                  <p>مجموع قیمت کالاها</p>
                  {cartItems.length > 0 && (
                    <p className="text-sm flex items-center justify-center gap-1 mb-1">
                      <span>({cartItems?.length}</span>
                      <span className="mt-0.5">کالا)</span>
                    </p>
                  )}
                </div>
                <p className="text-sm flex items-center justify-center gap-1">
                  <span>{priceFormatter(subTotal)}</span>
                  <span>تومان</span>
                </p>
              </div>

              <div className="flex items-center justify-between flex-wrap">
                <p>مجموع سبد خرید</p>
                <p className="text-sm flex items-center justify-center gap-1">
                  <span>{priceFormatter(subTotal)}</span>
                  <span>تومان</span>
                </p>
              </div>
            </div>

            <Link
              to="/checkout"
              className="bg-primary-blue rounded-lg text-white p-3 max-md:p-2 max-md:text-sm text-center"
            >
              ثبت سفارش
            </Link>

            <p className="text-dark-gray text-sm flex items-start justify-center gap-1">
              <HiOutlineExclamationCircle size={25} />
              <span className="max-md:text-xs">
                مبلغ سفارش هنوز پرداخت نشده و‌ در صورت اتمام موجودی، کالاها از
                سبد حذف می‌شوند.
              </span>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default CartPage;
