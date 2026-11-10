import type {
  ProfileGetMeResponse,
  ProfileGetSummaryResponse,
} from "@/types/profileTypes";
import { apiFetch } from "./apiClient";

export async function profileGetMe(): Promise<ProfileGetMeResponse> {
  return apiFetch("/api/users/me");
}

export async function profileGetSummary(): Promise<ProfileGetSummaryResponse> {
  return apiFetch("/api/users/me/summary");
}
