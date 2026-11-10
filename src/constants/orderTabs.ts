import { IoAlertCircleOutline } from "react-icons/io5";
import { FaRegCircleCheck } from "react-icons/fa6";
import { PiKeyReturnLight } from "react-icons/pi";
import { MdOutlineCancel } from "react-icons/md";
import type { IconType } from "react-icons/lib";

export const orderTabs = {
  current: {
    label: "در انتظار پرداخت",
    icon: IoAlertCircleOutline,
    className: "text-yellow-500",
  },
  delivered: {
    label: "تحویل شده",
    icon: FaRegCircleCheck,
    className: "text-green-500",
  },
  returned: {
    label: "مرجوع شده",
    icon: PiKeyReturnLight,
    className: "text-gray-500",
  },
  cancelled: {
    label: "لغو سیستمی",
    icon: MdOutlineCancel,
    className: "text-red-500",
  },
} satisfies Record<
  string,
  { label: string; icon: IconType; className: string }
>;
