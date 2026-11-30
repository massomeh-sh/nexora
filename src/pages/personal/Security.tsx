import { IoIosLogOut } from "react-icons/io";
import { FaChevronLeft } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { showConfirmationModal } from "@/store/ui/uiSlice";
import { useState } from "react";
import DeleteAccountConfirmationModal from "@/components/user/DeleteAccountConfirmationModal";

interface SecurityPageProps {
  editable: boolean;
}

function SecurityPage({ editable }: SecurityPageProps) {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);

  return (
    <section className="flex flex-col gap-5 text-lg">
      <h1
        className={`text-lg w-fit font-semibold pb-3 border-b-3 border-primary-blue ${editable ? "max-2xl:hidden" : ""}`}
      >
        حریم خصوصی
      </h1>
      <ul
        className={`*:border *:border-light-gray *:rounded-lg flex flex-col gap-2 ${editable ? "max-2xl:-mt-5" : ""} max-2xl:text-sm`}
      >
        <li>
          <button
            type="button"
            onClick={() => dispatch(showConfirmationModal("logout"))}
            className="flex items-center justify-between p-5 cursor-pointer w-full"
          >
            <div className="flex items-center gap-3">
              <IoIosLogOut size={25} className="text-dark-gray" />
              <span>خروج از حساب کاربری</span>
            </div>

            <FaChevronLeft size={15} />
          </button>
        </li>
        <li>
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="flex items-center justify-between p-5 cursor-pointer w-full"
          >
            <div className="flex items-center gap-3">
              <IoIosLogOut size={25} className="text-dark-gray" />
              <span>حذف حساب کاربری</span>
            </div>

            <FaChevronLeft size={15} />
          </button>
        </li>
      </ul>
      {showModal && (
        <DeleteAccountConfirmationModal
          isOpen={showModal}
          closeModal={() => setShowModal(false)}
        />
      )}
    </section>
  );
}

export default SecurityPage;
