import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import globalError from "../assets/img/globalError.png";
import notFoundError from "../assets/img/404.png";
import badRequestError from "../assets/img/400.png";
import unauthorisedError from "../assets/img/401.png";
import serverError from "../assets/img/500.png";
import { FaArrowRight } from "react-icons/fa";

// یا خطا از js میاد یا از نوع http هست که این نوع خطا رو با هوک isRouteErrorResponse میگیریم اگر true باشه ما خطا از نوع http داریم

function ErrorPage() {
  const error = useRouteError(); //برای گرفتن خطایی که از loader throw شده

  let title = "خطایی رخ داد";
  let message = "لطفا دوباره تلاش کنید";
  let actionLink = "/";
  let actionLabel = "بازگشت به خانه";
  let imgSrc = globalError;

  if (isRouteErrorResponse(error)) {
    console.log(error);

    switch (error.status) {
      case 401:
        title = "ورود الزامی است";
        imgSrc = unauthorisedError;
        message =
          "برای دسترسی به این بخش، ابتدا باید وارد حساب کاربری خود شوید. لطفاً با استفاده از حساب کاربری‌تان وارد شوید و سپس دوباره برای مشاهده این صفحه تلاش کنید. اگر قبلاً وارد حساب خود شده‌اید، ممکن است نشست کاربری شما منقضی شده باشد.";
        actionLabel = "ورود/ثبت نام";
        actionLink = "/auth";
        break;

      case 404:
        title = "صفحه ی مورد نظر پیدا نشد";
        imgSrc = notFoundError;
        message =
          "متأسفانه صفحه‌ای که به دنبال آن هستید پیدا نشد. ممکن است آدرس واردشده اشتباه باشد، صفحه حذف شده باشد یا نشانی آن تغییر کرده باشد. لطفاً آدرس صفحه را بررسی کنید یا برای ادامه خرید و مشاهده محصولات به صفحه اصلی بازگردید.";
        break;

      case 400:
        title = "درخواست معتبر نیست";
        imgSrc = badRequestError;
        message =
          "درخواست ارسالی شما دارای اطلاعات نامعتبر یا ناقصی است و امکان پردازش آن وجود ندارد. لطفاً اطلاعات واردشده را بررسی کنید و مطمئن شوید آدرس صفحه یا پارامترهای ارسالی صحیح هستند. در صورت ادامه مشکل، می‌توانید به صفحه اصلی بازگردید و دوباره تلاش کنید.";
        break;

      case 500:
        title = "خطای سرور";
        imgSrc = serverError;
        message =
          "متأسفانه هنگام پردازش درخواست شما مشکلی در سرور رخ داده است. این مشکل ممکن است موقتی باشد و ارتباطی با اطلاعات واردشده توسط شما نداشته باشد. لطفاً کمی صبر کنید و دوباره تلاش کنید. از شکیبایی شما سپاسگزاریم.";
        break;
    }
  } else if (error instanceof Error) {
    console.log(error);
    message =
      "متأسفانه مشکلی پیش‌بینی‌نشده رخ داده است و امکان نمایش این صفحه وجود ندارد. لطفاً دوباره تلاش کنید یا به صفحه اصلی بازگردید.";
  }

  return (
    <section>
      <div className="flex flex-col items-center justify-center gap-2 py-10 max-md:py-5">
        <div className="w-1/3 max-md:w-1/2 h-fit">
          <img src={imgSrc} className="object-cover w-full h-full" />
        </div>
        <h1 className="text-2xl">{title}</h1>
        <p className="w-1/2 max-md:w-full text-center text-sm text-dark-gray">
          {message}
        </p>
        <Link
          to={actionLink}
          className="bg-primary-blue text-white flex items-center gap-2 p-4 max-lg:p-2 rounded-lg mt-4"
        >
          <FaArrowRight />
          <span>{actionLabel}</span>
        </Link>
      </div>
    </section>
  );
}

export default ErrorPage;
