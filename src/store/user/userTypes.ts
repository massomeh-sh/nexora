import type { Address } from "@/types/profileTypes";

export interface UserState {
  _id: string | null;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  phone: string | null;
  addresses: Address[];
  isAuthenticated: boolean;
}
