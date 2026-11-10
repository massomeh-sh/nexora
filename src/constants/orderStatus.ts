export const STATUS_LABELS: Record<
  string,
  { label: string; className: string }
> = {
  pending: {
    label: "در انتظار پرداخت",
    className: "bg-yellow-100 text-yellow-700",
  },
  processing: {
    label: "در حال پردازش",
    className: "bg-blue-100 text-blue-700",
  },
  shipped: { label: "ارسال شده", className: "bg-blue-100 text-blue-700" },
  delivered: { label: "تحویل شده", className: "bg-green-100 text-green-700" },
  cancelled: { label: "لغو شده", className: "bg-red-100 text-red-700" },
  returned: { label: "مرجوع شده", className: "bg-gray-200 text-gray-700" },
};
