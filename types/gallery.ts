export type GalleryCategory =
  | "audio-video"
  | "networking"
  | "surveillance"
  | "digital-signage"
  | "civil-work"
  | "automation";

export type GalleryMedia = {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt?: string;
};

export type GalleryProject = {
  id: string;
  title: string;
  category: GalleryCategory;
  location?: string;
  description: string;
  cover: string;
  featured?: boolean;
  year?: string;
  services?: string[];
  media: GalleryMedia[];
};