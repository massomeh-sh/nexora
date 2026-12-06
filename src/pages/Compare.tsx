import { useAppSelector } from "@/hooks/useAppSelector";
import { removeFromCompare } from "@/store/compare/compareSlice";
import type { BreadCrumbsItem } from "@/types/breadCrumbsItem";
import BreadCrumbs from "@/UI/BreadCrumbs";
import ProductRating from "@/UI/ProductRating";
import { priceFormatter } from "@/utils/priceFormatter";
import { IoClose } from "react-icons/io5";
import { useDispatch } from "react-redux";
import EmptyCartIcon from "../assets/icons/empty-cart.svg?react";
import { useMemo } from "react";
import { addLocalItem, makeSelectIsInCart } from "@/store/cart/cartSlice";
import useAddToCart from "@/hooks/useAddToCart";
import { showCartSidebar } from "@/store/ui/uiSlice";
import { useNavigate } from "react-router";
import type { Product } from "@/types/product";
import store from "@/store";

const breadCrumbsItems: BreadCrumbsItem[] = [
  { label: "خانه", to: "/" },
  {
    label: "مقایسه محصولات",
  },
];

const attributeCellClassName =
  "border-b not-last:border-l border-light-gray p-4 text-center";
const tableCellClassName =
  "not-last:border-l border-b border-light-gray p-3 text-center";

function ComparePage() {
  const products = useAppSelector((state) => state.compare);
  const dispatch = useDispatch();
  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);
  const selectedIsInCart = useMemo(() => makeSelectIsInCart(), []);
  const navigate = useNavigate();

  const { mutate: addToCart } = useAddToCart();

  const handleRemoveProductFromCompare = (productId: string) => {
    dispatch(removeFromCompare(productId));
  };

  const handleAddToCart = (product: Product) => {
    const currentCartItem = selectedIsInCart(store.getState(), product._id);

    if (isAuthenticated && !currentCartItem?.isInCart) {
      addToCart({
        productId: product._id,
        quantity: 1,
      });
      dispatch(showCartSidebar());
    } else if (isAuthenticated && currentCartItem?.isInCart) navigate("/cart");

    if (!isAuthenticated && !currentCartItem?.isInCart) {
      dispatch(addLocalItem({ product: product, quantity: 1 }));
      dispatch(showCartSidebar());
    } else if (!isAuthenticated && currentCartItem?.isInCart) navigate("/cart");
  };

  const isEmpty = products.length === 0;

  return (
    <section className="flex flex-col max-md:-my-6">
      <BreadCrumbs items={breadCrumbsItems} />
      {isEmpty ? (
        <div className="flex flex-col items-center justify-center py-20">
          <EmptyCartIcon className="w-64 max-md:w-46" />
          <p className="mt-4 max-md:text-sm">هیج محصولی اضافه نشده است</p>
          <span className="text-dark-gray text-sm max-md:text-xs">
            به نظر می‌رسد هنوز محصولی به لیست مقایسه شما اضافه نشده است. اگر
            مایل هستید، دسته‌بندی محصولات را بررسی کنید.
          </span>
        </div>
      ) : (
        <div className="bg-white w-full overflow-x-auto table-auto p-4 rounded-sm">
          <table className="w-full min-w-[800px] max-2xl:min-w-[200px] border-collapse [&_tbody_tr:last-child>th]:border-b-0 [&_tbody_tr:last-child>td]:border-b-0">
            <thead>
              <tr>
                <th
                  className={`${attributeCellClassName} min-w-30 w-30 text-sm`}
                >
                  عکس ها
                </th>
                {products.map((product) => {
                  const currentCartItem = selectedIsInCart(
                    store.getState(),
                    product._id,
                  );

                  return (
                    <th
                      scope="col"
                      key={product._id}
                      className={`${attributeCellClassName} min-w-[260px] max-2xl:min-w-[50px]`}
                    >
                      <div className="flex flex-col gap-4 items-center max-lg:h-[250px] h-[350px]">
                        <div className="w-50 h-2/3 max-lg:w-40 max-lg:h-30 relative">
                          <img
                            src={`${import.meta.env.VITE_API_BASE_URL}${product.images?.[0]}`}
                            className="w-full h-full object-cover bg-light-gray rounded-sm border border-light-gray"
                            alt={product.name}
                          />
                          <button
                            onClick={() =>
                              handleRemoveProductFromCompare(product._id)
                            }
                            type="button"
                            className="absolute top-2 right-2 bg-white p-1 rounded-lg border border-light-gray cursor-pointer"
                          >
                            <IoClose />
                          </button>
                        </div>
                        <p className="line-clamp-2 max-lg:text-sm">
                          {product.name}
                        </p>
                        <button
                          onClick={() => handleAddToCart(product)}
                          type="button"
                          className="text-xs text-white bg-primary-blue p-3 max-lg:p-2 max-lg:text-xs rounded-sm cursor-pointer mt-auto hover:bg-white hover:text-primary-blue transition-colors duration-300 border border-primary-blue hover:border-primary-blue"
                        >
                          {currentCartItem
                            ? "مشاهده سبد خرید"
                            : "افزودن به سبد خرید"}
                        </button>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody className="text-sm">
              <tr>
                <th scope="row" className={attributeCellClassName}>
                  تخفیف
                </th>
                {products.map((product) => (
                  <td className={tableCellClassName} key={product._id}>
                    {product.discountPercent}%
                  </td>
                ))}
              </tr>

              <tr>
                <th className={attributeCellClassName} scope="row">
                  قیمت
                </th>
                {products.map((product) => (
                  <td className={tableCellClassName} key={product._id}>
                    {priceFormatter(
                      product.discountPercent > 0
                        ? product.discountPrice
                        : product.price,
                    )}{" "}
                    تومان
                  </td>
                ))}
              </tr>

              <tr>
                <th className={attributeCellClassName} scope="row">
                  موجودی
                </th>
                {products.map((product) => (
                  <td className={tableCellClassName} key={product._id}>
                    {product.stock ? "موجود" : "ناموجود"}
                  </td>
                ))}
              </tr>

              <tr>
                <th className={attributeCellClassName} scope="row">
                  امتیاز
                </th>
                {products.map((product) => (
                  <td className={tableCellClassName} key={product._id}>
                    <div className="flex flex-wrap justify-center gap-3">
                      <ProductRating rating={product.rating} />
                      <p className="-mt-1 text-dark-gray">
                        ({product.rating.toFixed(1)} امتیاز)
                      </p>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ComparePage;
