import type { ReviewTabDetail } from "@/types/profileTypes";
import EmptyNoteBookIcon from "../assets/icons/empty-note.svg?react";
import NoQuestionManIcon from "../assets/icons/no-question.svg?react";

export const reviewTabs: ReviewTabDetail[] = [
  {
    id: 1,
    label: "در انتظار دیدگاه",
    query: "pending",
    emptyMessage: "محصولی برای ثبت دیدگاه ندارید.",
    icon: EmptyNoteBookIcon,
  },
  {
    id: 2,
    label: "دیدگاه های من",
    query: "comments",
    emptyMessage: "هنوز دیدگاهی ثبت نکرده‌اید.",
    icon: EmptyNoteBookIcon,
  },
  {
    id: 3,
    label: "پرسش های من",
    query: "questions",
    emptyMessage: "هنوز پرسشی ثبت نکرده‌اید.",
    icon: NoQuestionManIcon,
  },
];
