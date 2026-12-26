export type ProductCategory =
  | "networking"
  | "surveillance"
  | "audio-video"
  | "digital-signage"
  | "access-control"
  | "power-ups"
  | "smart-solutions";

export type GalleryProduct = {
  id: string;
  name: string;
  category: ProductCategory;
  image: string;
  description: string;
  features?: string[];
  images?: string[];
  video?: string;
  badge?: string;
};