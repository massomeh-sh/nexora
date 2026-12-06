import { profileGetAddressesOptions } from "@/api/profileQueries";
import { showModal } from "@/store/ui/uiSlice";
import DotsSpinner from "@/UI/DotsSpinner";
import MyAddress from "@/UI/MyAddress";
import { useQuery } from "@tanstack/react-query";
import { type JSX } from "react";
import { FaLocationCrosshairs } from "react-icons/fa6";
import { IoMdAdd } from "react-icons/io";
import { useDispatch } from "react-redux";
import NoAddressIcon from "../../assets/icons/no-address.svg?react";
import { useAppSelector } from "@/hooks/useAppSelector";
import { MdOutlineAddLocationAlt } from "react-icons/md";
import RemoveAddressConfirmationModal from "@/components/amazingOffers/RemoveAddressConfirmationModal";

const headerClassName =
  "text-lg font-semibold pb-3 border-b-3 border-primary-blue w-20";

interface AddressPageProps {
  fullScreenOnMobile?: boolean;
  editable?: boolean;
}

function AddressesPage({
  fullScreenOnMobile,
  editable,
}: AddressPageProps): JSX.Element {
  const dispatch = useDispatch();
  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);

  const { data, isLoading } = useQuery({
    ...profileGetAddressesOptions(),
    enabled: isAuthenticated,
  });

  const handleShowModal = () => {
    dispatch(showModal("addAddress"));
  };

  if (data?.addresses.length === 0) {
    return (
      <div
        className={`${fullScreenOnMobile ? "max-2xl:overflow-y-auto max-2xl:scrollbar-y-auto max-2xl:fixed max-2xl:inset-0 max-2xl:z-[102] max-2xl:bg-white" : ""}`}
      >
        <h1
          className={`${headerClassName} ${editable ? "max-2xl:hidden" : ""}`}
        >
          آدرس ها
        </h1>
        <div className="flex flex-col gap-4 items-center justify-center my-20">
          <NoAddressIcon />
          <p>هنوز آدرسی ثبت نکرده اید.</p>
          <button
            onClick={handleShowModal}
            className="flex items-center gap-2 border border-primary-blue text-primary-blue p-3 rounded-lg text-lg cursor-pointer"
          >
            <MdOutlineAddLocationAlt size={20} />
            <span>ثبت آدرس</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <section
      dir="ltr"
      className={`flex flex-col gap-10 ${fullScreenOnMobile ? "max-2xl:overflow-y-auto max-2xl:scrollbar-y-auto max-2xl:fixed max-2xl:inset-0 max-2xl:z-[102] max-2xl:bg-white max-2xl:p-6" : ""}`}
    >
      <div dir="rtl" className="flex items-center justify-between">
        <h1
          className={`${headerClassName} ${editable ? "max-2xl:hidden" : ""}`}
        >
          آدرس ها
        </h1>
        <button
          onClick={handleShowModal}
          className="max-2xl:hidden flex items-center cursor-pointer gap-2 text-primary-red font-semibold"
        >
          <IoMdAdd size={25} />
          <span>افزودن آدرس جدید</span>
        </button>
      </div>
      <button
        onClick={handleShowModal}
        className="flex items-center gap-2 2xl:hidden fixed bottom-10 left-6 bg-[#EF4056] text-white p-4 rounded-full shadow-[0_0_5px_rgba(0,0,0,0.5)] z-10 cursor-pointer max-md:text-sm"
      >
        <MdOutlineAddLocationAlt size={25} />

        <span>ثبت آدرس جدید</span>
      </button>
      <div
        dir="rtl"
        className={`flex flex-col gap-6 ${editable ? "max-2xl:-mt-15" : ""}`}
      >
        <button
          onClick={handleShowModal}
          className="w-full cursor-pointer border border-dashed border-gray-300 rounded-lg flex items-center gap-2 px-5 text-lg max-md:text-sm text-dark-gray py-4"
        >
          <FaLocationCrosshairs />
          <span>انتخاب موقعیت از نقشه</span>
        </button>

        <h2 className="text-lg max-2xl:text-[16px]">آدرس های من</h2>

        {isLoading && <DotsSpinner />}

        {!isLoading && data?.addresses.length === 0 && <p>nothing found</p>}
        {!isLoading && (
          <ul dir="rtl" className="flex flex-col gap-6 max-2xl:text-[14px]">
            {data?.addresses.map((a) => (
              <li key={a._id} className="cursor-pointer">
                <MyAddress
                  addressDetails={a}
                  showAddAddressModal={handleShowModal}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
      <RemoveAddressConfirmationModal />
    </section>
  );
}

export default AddressesPage;
