import { profileGetMeOption } from "@/api/profileQueries";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useSheetRoute } from "@/hooks/useSheetRoute";
import { showModal } from "@/store/ui/uiSlice";
import type { PersonalInfo } from "@/types/account";
import type { User } from "@/types/profileTypes";
import DotsSpinner from "@/UI/DotsSpinner";
import { phoneNumberFormatter } from "@/utils/phoneNumberFormatter";
import { useQuery } from "@tanstack/react-query";
import { FiEdit3 } from "react-icons/fi";
import { useDispatch } from "react-redux";

function PersonalPage() {
  const { data, isLoading } = useQuery(profileGetMeOption());
  const { open } = useSheetRoute("edit-personal-info");

  const dispatch = useDispatch();

  const user: User | undefined = data?.user;

  const isDesktop = useMediaQuery("(min-width: 1024px)");

  if (isLoading) {
    return (
      <div className="my-auto">
        <DotsSpinner />
      </div>
    );
  }

  const handleEditProfileInfo = () => {
    if (isDesktop) {
      dispatch(showModal("editPersonalInfo"));
    } else {
      open();
    }
  };

  const personalInfo: PersonalInfo[] = [
    {
      id: 1,
      label: "نام",
      value: user?.firstName ?? "",
    },
    {
      id: 2,
      label: "نام خانوادگی",
      value: user?.lastName ?? "",
    },
    {
      id: 3,
      label: "شماره تماس",
      value: phoneNumberFormatter(data?.user?.phone ?? "") ?? "",
    },
    {
      id: 4,
      label: "ایمیل",
      value: data?.user?.email ?? "",
    },
  ];

  return (
    <section className="text-lg flex flex-col gap-5 max-2xl:gap-2 max-2xl:-mt-6">
      <div className="flex items-center justify-between">
        <div className="flex items-start justify-center gap-4 max-md:gap-1">
          <h1 className="text-lg font-semibold 2xl:border-b-3 2xl:border-primary-blue">
            اطلاعات شناسایی
          </h1>
          <span className="text-green-800 bg-green-100 rounded-full self-center text-sm px-2 py-0.5 max-2xl:text-sm max-md:text-xs">
            تایید شده
          </span>
        </div>
        <button
          onClick={handleEditProfileInfo}
          className="flex items-center gap-1.5 cursor-pointer max-2xl:text-sm"
        >
          <FiEdit3 />
          <span>ویرایش</span>
        </button>
      </div>
      <ul className="grid grid-cols-2 max-2xl:flex max-2xl:flex-col max-2xl:text-[16px] border border-lightest-gray rounded-lg">
        {personalInfo.map((info, index) => (
          <li
            key={info.id}
            className={`flex flex-col gap-2 w-full p-4 2xl:odd:border-e border-lightest-gray ${index < 2 ? "border-b" : ""} max-2xl:last:border-t`}
          >
            <span>{info.label}</span>
            <span className="text-dark-gray">{info.value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default PersonalPage;
