export interface GetLocationFromPositionResponse {
  city: string;
  country: string;
  district: string;
  formatted_address: string;
  state: string;
  location: [number, number];
}

export interface PositionItem {
  city: string;
  location: { latitude: number; longitude: number };
  neighbourhood: string;
  province: string;
}

export interface GetPositionFromAddressResponse {
  items: PositionItem[];
}
