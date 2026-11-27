import type { Product } from "@/types/product.ts";
import type { Address } from "@/types/profileTypes";

export interface ProductAlertState {
  productName: string;
  productImage: string;
  productId: string;
  variantId?: string;
  type: "add" | "remove";
}

export interface uiState {
  currentModal:
    | "quickView"
    | "shareLink"
    | "addAddress"
    | "editPersonalInfo"
    | null;
  currentBottomSheet: "sortReview" | null;
  confirmationModal:
    | "cart"
    | "wishlist"
    | "address"
    | "history"
    | "logout"
    | null;
  activeSidebar: "cart" | "wishlist" | "menu" | null;
  selectedProduct: Product | undefined;
  productAlert: ProductAlertState | null;
}

export type Confirmation =
  | "cart"
  | "wishlist"
  | "address"
  | "history"
  | "logout"
  | null;

export type Step = "map" | "details" | "confirm" | "manual" | "confirmMap";

export interface addressDraftState {
  step: Step;
  draft: Partial<Address>;
  isEditing: boolean;
}
