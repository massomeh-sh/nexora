import type {
  GetLocationFromPositionResponse,
  GetPositionFromAddressResponse,
} from "@/types/location";
import { apiFetch } from "./apiClient";

export async function getAddressFromPosition({
  lat,
  lng,
}: {
  lat: number;
  lng: number;
}): Promise<GetLocationFromPositionResponse> {
  return apiFetch(`/api/geo/reverse?lat=${lat}&lng=${lng}`);
}

export async function getPositionFromAddress(
  address: string,
): Promise<GetPositionFromAddressResponse> {
  return apiFetch(`/api/geo/search?address=${encodeURIComponent(address)}`);
}
