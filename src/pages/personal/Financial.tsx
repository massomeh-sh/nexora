import { CiCreditCard1 } from "react-icons/ci";

interface FinancialPageProps {
  editable: boolean;
}

function FinancialPage({ editable }: FinancialPageProps) {
  return (
    <section>
      <h1
        className={`text-lg w-fit font-semibold pb-3 border-b-3 border-primary-blue ${editable ? "max-2xl:hidden" : ""}`}
      >
        امور مالی
      </h1>
      <div>
        <div className="flex flex-col gap-3 items-center justify-center my-20">
          <span className="bg-gray-100 text-dark-gray p-2 rounded-lg">
            <CiCreditCard1 size={40} />
          </span>
          <p>بخش مالی هنوز فعال نشده است</p>
          <span className="text-dark-gray text-sm text-center">
            امکانات مالی و مشاهده جزعیات تراکنش ها در نسخه های آینده در دسترس
            شما قرار خواهد گرفت.
          </span>
          <span className="text-primary-blue text-sm bg-blue-200 rounded-full px-2">
            درحال توسعه
          </span>
        </div>
      </div>
    </section>
  );
}

export default FinancialPage;
