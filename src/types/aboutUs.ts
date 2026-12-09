export interface Member {
  id: number;
  name: string;
  role: string;
  image: string;
}

export interface FeedBackType {
  id: number;
  image: string;
  name: string;
  feedback: string;
  date: string;
}

export type SwiperDirection = "next" | "prev";
