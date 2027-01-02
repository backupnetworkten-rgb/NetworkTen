export type ProductCategory =
  | "access-point"
  | "audio-video"
  | "networking"
  | "surveillance"

export type ProductLayout =
  | "normal"
  | "wide"
  | "tall"
  | "large";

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

  layout?: ProductLayout;
};