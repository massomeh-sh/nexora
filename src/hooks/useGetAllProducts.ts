import { getProducts } from "@/api/products";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";

interface UseGetAllProductsProps {
  deals?: boolean;
  category?: string;
  limit?: string;
}

export const useGetAllProducts = ({
  deals,
  category,
  limit,
}: UseGetAllProductsProps = {}) => {
  const [searchParams] = useSearchParams();

  const page = searchParams.get("page") || "1";
  const keyword = searchParams.get("keyword") ?? "";
  const selectedCategory = category ?? searchParams.get("category") ?? "";
  const rating = searchParams.get("rating") ?? "";
  const minPrice = searchParams.get("minPrice") ?? "";
  const maxPrice = searchParams.get("maxPrice") ?? "";
  const sort = searchParams.get("sort") ?? "";
  const selectedLimit = limit ?? searchParams.get("limit") ?? "";

  const filters = {
    keyword,
    category: selectedCategory,
    rating,
    minPrice,
    maxPrice,
    page,
    sort,
    limit: selectedLimit,
    deals,
  };

  return useQuery({
    queryKey: [
      "products",
      keyword,
      selectedCategory,
      rating,
      maxPrice,
      minPrice,
      page,
      sort,
      selectedLimit,
      deals,
    ],
    queryFn: () => getProducts(filters),
  });
};
