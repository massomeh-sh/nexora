import { profileGetAddressesOptions } from "@/api/profileQueries";
import { showModal } from "@/store/ui/uiSlice";
import DotsSpinner from "@/UI/DotsSpinner";
import MyAddress from "@/UI/MyAddress";
import { useQuery } from "@tanstack/react-query";
import { useEffect, type JSX } from "react";
import { FaLocationCrosshairs } from "react-icons/fa6";
import { IoMdAdd } from "react-icons/io";
import { useDispatch } from "react-redux";
import NoAddressIcon from "../../assets/icons/no-address.svg?react";
import { MdOutlineAddLocationAlt } from "react-icons/md";
import { toast } from "sonner";

const headerClassName =
  "text-lg font-semibold pb-3 border-b-3 border-primary-blue w-20";

function AddressesPage(): JSX.Element {
  const dispatch = useDispatch();

  const { data, isLoading, isError, error } = useQuery(
    profileGetAddressesOptions(),
  );

  useEffect(() => {
    if (isError) {
      toast.error(error.message || "خطایی در دریافت دیدگاه شما رخ داد", {
        id: "address-error",
      });
    }
  }, [isError, error]);

  const handleShowModal = () => {
    dispatch(showModal("addAddress"));
  };

  if (data?.addresses.length === 0) {
    return (
      <div>
        <h1 className={headerClassName}>آدرس ها</h1>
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
    <section className="flex flex-col gap-10">
      <div className="flex items-center justify-between">
        <h1 className={headerClassName}>آدرس ها</h1>
        <button
          onClick={handleShowModal}
          className="flex items-center cursor-pointer gap-2 text-primary-red font-semibold"
        >
          <IoMdAdd size={25} />
          <span>افزودن آدرس جدید</span>
        </button>
      </div>
      <div className="px-2 flex flex-col gap-6">
        <button
          onClick={handleShowModal}
          className="w-full cursor-pointer border border-dashed border-gray-300 rounded-lg flex items-center gap-2 px-5 text-lg text-dark-gray py-4"
        >
          <FaLocationCrosshairs />
          <span>انتخاب موقعیت از نقشه</span>
        </button>

        <h2 className="text-lg">آدرس های من</h2>

        {isLoading && <DotsSpinner />}

        {!isLoading && data?.addresses.length === 0 && <p>nothing found</p>}
        {!isLoading && (
          <ul className="flex flex-col gap-6">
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
    </section>
  );
}

export default AddressesPage;
