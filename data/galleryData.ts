import type {
  GalleryCategory,
  GalleryProject,
} from "@/types/gallery";

export const galleryCategories: {
  id: GalleryCategory | "all";
  label: string;
}[] = [
  { id: "all", label: "All Projects" },
  { id: "audio-video", label: "Audio & Video" },
  { id: "networking", label: "Networking & Wi-Fi" },
  { id: "surveillance", label: "Surveillance" },
  { id: "digital-signage", label: "Digital Signage" },
  { id: "civil-work", label: "Civil & Infrastructure" },
  { id: "automation", label: "Smart Automation" },
];

// Example projects. Replace with actual NetworkTen work.
export const galleryProjects: GalleryProject[] = [
  {
    id: "av-demo-1",
    title: "INDIAN PORTS - Conference Room",
    category: "audio-video",
    description:
      "An integrated meeting-room experience combining presentation displays, conferencing and clear audio.",
    cover: "/gallery/audio-video/1.jpg",
    featured: true,
    services: ["Video conferencing", "AV integration"],
    media: [
      {
        type: "image",
        src: "/gallery/audio-video/1.jpg",
      },
      {
        type: "image",
        src: "/gallery/audio-video/2.jpg",
      },

      {
        type: "image",
        src: "/gallery/audio-video/3.jpg",
      },

      {
        type: "image",
        src: "/gallery/audio-video/4.jpg",
      },
    ],
  },

  {
    id: "av-demo-2",
    title: "Auditorium Solution",
    category: "audio-video",
    description:
      "An integrated meeting-room experience combining presentation displays, conferencing and clear audio.",
    cover: "/gallery/audio-video/1.1.jpg",
    featured: true,
    services: ["Video conferencing", "AV integration"],
    media: [
      {
        type: "image",
        src: "/gallery/audio-video/1.1.jpg",
      },
      {
        type: "image",
        src: "/gallery/audio-video/2.1.jpg",
      },

      {
        type: "image",
        src: "/gallery/audio-video/10.jpg",
      },

      {
        type: "image",
        src: "/gallery/audio-video/11.jpg",
      },
    ],
  },

  {
    id: "av-demo-3",
    title: "IIT Kanpur - Conference Room",
    category: "audio-video",
    description:
      "An integrated meeting-room experience combining presentation displays, conferencing and clear audio.",
    cover: "/gallery/audio-video/12.jpg",
    featured: true,
    services: ["Video conferencing", "AV integration"],
    media: [
      {
        type: "image",
        src: "/gallery/audio-video/12.jpg",
      },
      {
        type: "image",
        src: "/gallery/audio-video/13.jpg",
      },

      {
        type: "image",
        src: "/gallery/audio-video/14.jpg",
      },

      {
        type: "image",
        src: "/gallery/audio-video/15.jpg",
      },

      {
        type: "image",
        src: "/gallery/audio-video/16.jpg",
      },
    ],
  },


  {
    id: "network-demo",
    title: "Enterprise Network Infrastructure",
    category: "networking",
    description:
      "Structured cabling, switching and wireless connectivity designed for reliable operations.",
    cover: "/gallery/networking/network-1.jpg",
    featured: true,
    services: ["Structured cabling", "Wi-Fi"],
    media: [
      {
        type: "image",
        src: "/gallery/networking/network-1.jpg",
      },
      {
        type: "video",
        src: "/gallery/networking/network-demo.mp4",
        poster: "/gallery/networking/network-1.jpg",
      },
    ],
  },

  {
    id: "security-demo",
    title: "ANPR Camera Installation - Delhi Police",
    category: "surveillance",
    description:
      "Security camera coverage and centralized monitoring for modern facilities.",
    cover: "/gallery/surveillance/2.jpg",
    services: ["CCTV", "Monitoring"],
    media: [
      {
        type: "image",
        src: "/gallery/surveillance/2.jpg",
      },
      {
        type: "image",
        src: "/gallery/surveillance/1.jpg",
      },
      {
        type: "video",
        src: "/gallery/surveillance/ANPR Camera.mp4",
        poster: "/gallery/surveillance/2.jpg",
      },
    ],
  },
  {
    id: "signage-demo",
    title: "Immersive Digital Display",
    category: "digital-signage",
    description:
      "High-impact commercial display solutions for communication and visual experiences.",
    cover: "/gallery/digital-signage/signage-1.jpg",
    services: ["LED displays", "Digital signage"],
    media: [
      {
        type: "image",
        src: "/gallery/digital-signage/signage-1.jpg",
      },
      {
        type: "video",
        src: "/gallery/digital-signage/signage-demo.mp4",
        poster: "/gallery/digital-signage/signage-1.jpg",
      },
    ],
  },
  {
    id: "civil-demo-1",
    title: "Motibagh [Delhi]- Complete Interior Work",
    category: "civil-work",
    description:
      "Site infrastructure, fit-out and electrical integration for commercial spaces.",
    cover: "/gallery/civil-work/7.png",
    services: ["Civil works", "Infrastructure"],
    media: [
      {
        type: "image",
        src: "/gallery/civil-work/7.png",
      },
      {
        type: "image",
        src: "/gallery/civil-work/5.png",
      },
       {
        type: "image",
        src: "/gallery/civil-work/6.jpeg",
      },
      {
        type: "image",
        src: "/gallery/civil-work/8.png",
      },
      {
        type: "video",
        src: "/gallery/civil-work/11.mp4",
        poster: "/gallery/civil-work/7.png",
      },
      {
        type: "video",
        src: "/gallery/civil-work/12.mp4",
        poster: "/gallery/civil-work/6.jpeg",
      },
      {
        type: "video",
        src: "/gallery/civil-work/13.mp4",
        poster: "/gallery/civil-work/5.png",
      },
    ],
  },

  {
    id: "civil-demo-2",
    title: "Intelligence Bureau - Dehradun",
    category: "civil-work",
    description:
      "Site infrastructure, fit-out and electrical integration for commercial spaces.",
    cover: "/gallery/civil-work/1.jpeg",
    services: ["Civil works", "Infrastructure"],
    media: [
      {
        type: "image",
        src: "/gallery/civil-work/1.jpeg",
      },
      {
        type: "image",
        src: "/gallery/civil-work/2.jpeg",
      },
      {
        type: "image",
        src: "/gallery/civil-work/3.jpeg",
      },
      {
        type: "image",
        src: "/gallery/civil-work/4.jpeg",
      },
      {
        type: "video",
        src: "/gallery/civil-work/1.mp4",
        poster: "/gallery/civil-work/1.jpeg",
      },
    ],
  },
];