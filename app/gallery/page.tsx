import type { Metadata } from "next";
import GalleryPage from "@/components/gallery/GalleryPage";

export const metadata: Metadata = {
  title: "Project Gallery | NetworkTen",
  description:
    "Explore NetworkTen project categories, installations, photos and videos.",
};

export default function Page() {
  return <GalleryPage />;
}