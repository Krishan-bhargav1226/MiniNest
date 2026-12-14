import type { BadgeTone } from "@/components/ui/Badge";
import type { CollectionId, ProductBadge } from "@/types";

/** Pastel tile behind product photos, by collection. */
export const collectionTile: Record<CollectionId, string> = {
  keychains: "bg-peach-soft",
  accessories: "bg-lilac-soft",
  stationery: "bg-sky-soft",
};

export const badgeTone: Record<ProductBadge, BadgeTone> = {
  Bestseller: "sun",
  New: "mint",
  Trending: "lilac",
  Limited: "brand",
};
