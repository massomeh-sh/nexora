import { createBrowserRouter, Navigate } from "react-router";
import LayoutPage from "../pages/Layout.tsx";
import HomePage from "../pages/Home.tsx";
import SignInPage from "../pages/auth/SignIn.tsx";
import SignUpPage from "../pages/auth/SignUp.tsx";
import ForgotPasswordPage from "../pages/auth/ForgotPassword.tsx";
import AuthLayoutPage from "../pages/auth/AuthLayout.tsx";
import CheckEmailPage from "../pages/auth/ChackEmail.tsx";
import VerifyEmailPage from "../pages/auth/VerifyEmail.tsx";
import ResetPasswordPage from "../pages/auth/ResetPassword.tsx";
import ProfilePage from "../pages/profile/Profile.tsx";
import WishlistPage from "../pages/Wishlist.tsx";
import CartPage from "../pages/Cart.tsx";
import ProductPage from "../pages/Product.tsx";
import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import ProductsPage from "../pages/Products.tsx";
import { searchLoader } from "../loaders/searchLoader.ts";
import MobileOnlyRoute from "@/routes/MobileOnlyRoute.tsx";
import CategoriesPage from "@/pages/Categories.tsx";
import CheckoutPage from "@/pages/Checkout.tsx";
import { checkoutLoader } from "@/loaders/checkoutLoader.ts";
import PaymentResultPage from "@/pages/PaymentResult.tsx";
import OrdersPage from "@/pages/profile/Orders.tsx";
import ListsPage from "@/pages/profile/Lists.tsx";
import CommentsPage from "@/pages/profile/Comments.tsx";
import AddressesPage from "@/pages/profile/Addresses.tsx";
import UserHistoryPage from "@/pages/profile/UserHistory.tsx";
import ProfileLayoutPage from "@/pages/profile/ProfileLayout.tsx";
import { getMeLoader } from "@/loaders/profile/getMeLoader.ts";
import { ordersLoader } from "@/loaders/profile/ordersLoader.ts";
import OrderDetailsPage from "@/pages/profile/OrderDetails.tsx";
import { orderDetailsLoader } from "@/loaders/profile/orderDetailsLoader.ts";
import { wishlistLoader } from "@/loaders/profile/wishlistLoader.ts";
import { reviewsLoader } from "@/loaders/profile/reviewsLoader.ts";
import { addressesLoader } from "@/loaders/profile/addressesLoader.ts";
import { userHistoryLoader } from "@/loaders/profile/userHistoryLoader.ts";
import PersonlLayoutPage from "@/pages/personal/PersonalLayout.tsx";
import PersonalPage from "@/pages/personal/Personal.tsx";
import FinancialPage from "@/pages/personal/Financial.tsx";
import SecurityPage from "@/pages/personal/Security.tsx";
import { toast } from "sonner";
import ErrorPage from "@/pages/Error.tsx";
import NotFoundPage from "@/pages/NotFound.tsx";
import PageLoader from "@/UI/PageLoader.tsx";
import IncredibleOffersPage from "@/pages/IncredibleOffers.tsx";
import ComparePage from "@/pages/Compare.tsx";
import AboutUsPage from "@/pages/AboutUs.tsx";

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      if ((query.meta as { silent?: boolean } | undefined)?.silent) return;
      const meta = query.meta as { errorMessage?: string };

      const message =
        error instanceof Error
          ? error.message
          : (meta.errorMessage ?? "خطایی رخ داد");

      toast.error(message, {
        id: query.queryHash,
      });
    },
  }),
  mutationCache: new MutationCache({
    onSuccess: async (_data, _variables, _context, mutation) => {
      const key = mutation.options.mutationKey;
      if (key) {
        await queryClient.invalidateQueries({
          queryKey: key,
        });
      }
    },
  }),

  defaultOptions: { queries: { staleTime: 60 * 1000 } },
});

const router = createBrowserRouter([
  { path: "*", element: <NotFoundPage /> },
  {
    element: <LayoutPage />,
    children: [
      {
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <PageLoader />,
        children: [
          {
            path: "error/:status",
            loader: ({ params }) => {
              throw new Response("Error", { status: Number(params.status) });
            },
          },
          { path: "/", element: <HomePage /> },
          {
            element: <MobileOnlyRoute />,
            children: [{ path: "/categories", element: <CategoriesPage /> }],
          },
          {
            path: "profile",
            element: <ProfileLayoutPage />,
            loader: getMeLoader,
            children: [
              { index: true, element: <ProfilePage /> },
              { path: "orders", element: <OrdersPage />, loader: ordersLoader },
              {
                path: "orders/:orderId",
                element: <OrderDetailsPage />,
                loader: orderDetailsLoader,
              },
              { path: "lists", element: <ListsPage />, loader: wishlistLoader },
              {
                path: "comments",
                element: <CommentsPage />,
                loader: reviewsLoader,
              },
              {
                path: "addresses",
                element: <AddressesPage fullScreenOnMobile />,
                loader: addressesLoader,
              },
              {
                path: "user-history",
                element: <UserHistoryPage />,
                loader: userHistoryLoader,
              },
            ],
          },
          {
            path: "wishlist",
            element: <WishlistPage />,
          },
          {
            path: "cart",
            element: <CartPage />,
          },
          {
            path: "product/:productName",
            element: <ProductPage />,
          },
          {
            path: "products",
            element: <ProductsPage />,
            loader: searchLoader,
          },
          {
            path: "checkout",
            element: <CheckoutPage />,
            loader: checkoutLoader,
          },
          {
            path: "payment",
            children: [
              { index: true, element: <Navigate to="/checkout" replace /> },
              { path: "result", element: <PaymentResultPage /> },
            ],
          },
          {
            path: "incredible-offers",
            element: <IncredibleOffersPage />,
          },
          {
            path: "compare",
            element: <ComparePage />,
          },
          {
            path: "about-us",
            element: <AboutUsPage />,
          },
        ],
      },
    ],
  },
  {
    element: <AuthLayoutPage />,
    path: "/auth",
    children: [
      { index: true, element: <SignInPage /> },
      { path: "signUp", element: <SignUpPage /> },
      { path: "check-email", element: <CheckEmailPage /> },
      { path: "verify-email/:token", element: <VerifyEmailPage /> },
      { path: "forgot-password", element: <ForgotPasswordPage /> },
      { path: "reset-password/:token", element: <ResetPasswordPage /> },
    ],
  },
  {
    element: <PersonlLayoutPage />,
    loader: getMeLoader,
    hydrateFallbackElement: <PageLoader />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/personal", element: <PersonalPage /> },
      {
        path: "/financial",
        element: <FinancialPage editable />,
      },
      {
        path: "/security",
        element: <SecurityPage editable />,
      },
      {
        path: "address",
        element: <AddressesPage editable />,
      },
    ],
  },
]);

export default router;
