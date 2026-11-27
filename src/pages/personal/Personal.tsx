import { profileGetMeOption } from "@/api/profileQueries";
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
  console.log(data);

  const dispatch = useDispatch();

  const user: User | undefined = data?.user;

  if (isLoading) {
    return (
      <div className="my-auto">
        <DotsSpinner />
      </div>
    );
  }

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
    <section className="text-lg flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="flex items-start gap-4">
          <h1 className="text-lg font-semibold pb-3 border-b-3 border-primary-blue">
            اطلاعات شناسایی
          </h1>
          <span className="text-green-800 bg-green-100 rounded-full text-sm px-2 py-0.5">
            تایید شده
          </span>
        </div>
        <button
          onClick={() => dispatch(showModal("editPersonalInfo"))}
          className="flex items-center gap-1 cursor-pointer"
        >
          <FiEdit3 />
          <span>ویرایش</span>
        </button>
      </div>
      <ul className="grid grid-cols-2 border border-lightest-gray rounded-lg">
        {personalInfo.map((info, index) => (
          <li
            key={info.id}
            className={`flex flex-col gap-2 w-full p-4 odd:border-e border-lightest-gray ${index < 2 ? "border-b" : ""}`}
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
