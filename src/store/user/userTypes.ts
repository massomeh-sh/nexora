import type { Address } from "@/types/profileTypes";

export interface UserState {
  _id: string | null;
  name: string | null;
  email: string | null;
  phone: string | null;
  addresses: Address[];
  isAuthenticated: boolean;
}
