export const SORT_OPTIONS = [
  { value: "", label: "جدیدترین" },
  { value: "price_asc", label: "ارزان ترین" },
  { value: "price_desc", label: "گران ترین" },
  { value: "rating", label: "بیشترین امتیاز" },
  { value: "discount", label: "بیشترین تخفیف" },
];

export const PROFILE_SORT_OPTIONS = [
  { value: "newest", label: "جدیدترین" },
  { value: "cheapest", label: "ارزان ترین" },
  { value: "expensive", label: "گران ترین" },
] as const;

export const SORT_OPTIONS_QUANTITY = [
  { value: "", label: "تعداد در صفحه" },
  { value: "12", label: "12 کالا" },
  { value: "16", label: "16 کالا" },
  { value: "20", label: "20 کالا" },
];
