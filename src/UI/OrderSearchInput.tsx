import { IoIosCloseCircle } from "react-icons/io";
import { IoSearchOutline } from "react-icons/io5";

interface OrderSearchInputProps {
  inputValue: string;
  onChange: (newQuery: string) => void;
  onCloseSearch?: () => void;
  close?: boolean;
}

function OrderSearchInput({
  inputValue,
  onChange,
  onCloseSearch,
  close = false,
}: OrderSearchInputProps) {
  return (
    <div className="relative 2xl:hidden mx-6 h-12">
      <input
        inputMode="search"
        value={inputValue}
        onChange={(e) => onChange(e.target.value)}
        className="outline-none leading-normal w-full h-full py-6 placeholder:text-gray-400 ps-12 pe-12 caret-primary-blue focus:border-b-2 focus:border-primary-blue rounded-lg bg-lightest-gray appearance-none"
        placeholder="جستجو در سفارش ها"
      />
      <button
        type="submit"
        aria-label="اعمال سرچ"
        className="absolute top-1/2 -translate-y-1/2 right-4"
      >
        <IoSearchOutline size={20} />
      </button>
      {close && (
        <button
          onClick={onCloseSearch}
          type="button"
          aria-label="بستن سرچ"
          className="absolute top-1/2 -translate-y-1/2 left-3 cursor-pointer"
        >
          <IoIosCloseCircle size={20} />
        </button>
      )}
    </div>
  );
}

export default OrderSearchInput;
