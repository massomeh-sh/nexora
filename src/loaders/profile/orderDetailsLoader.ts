import { getOrderDetailsOptions } from "@/api/orderQueries";
import { queryClient } from "@/routes/router.tsx";
import type { LoaderFunctionArgs } from "react-router";

export async function orderDetailsLoader({ params }: LoaderFunctionArgs) {
  const id = params.orderId;
  if (!id) return null;

  queryClient.query(getOrderDetailsOptions(id));

  return null;
}
