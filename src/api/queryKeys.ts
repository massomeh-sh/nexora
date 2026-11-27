export const keys = {
  me: {
    all: ["me"] as const,
    profile: () => ["me", "profile"] as const,
    account: () => ["me", "account"] as const,
    summary: () => ["me", "summary"] as const,
    addresses: () => ["me", "addresses"] as const,
    cart: () => ["me", "cart"] as const,

    orders: () => ["me", "orders"] as const,
    wishlist: () => ["me", "wishlist"] as const,
    reviews: () => ["me", "reviews"] as const,
    history: () => ["me", "history"] as const,

    ordersList: (tab: string, q: string) =>
      ["me", "orders", "list", tab, q] as const,
    orderDetails: (id: string) => ["me", "orders", "details", id] as const,
    wishlistSorted: (sort: string) => ["me", "wishlist", sort] as const,
    reviewsByTab: (tab: string) => ["me", "reviews", tab] as const,
    historyLimited: (limit?: number) => ["me", "history", limit] as const,
  },
};
