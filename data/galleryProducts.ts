import type {
  GalleryProduct,
  ProductCategory,
} from "@/types/galleryProduct";

export const productCategories: {
  id: ProductCategory;
  label: string;
}[] = [
  { id: "networking", label: "Networking & Wi-Fi" },
  { id: "surveillance", label: "Surveillance & CCTV" },
  { id: "audio-video", label: "Audio & Video Solutions" },
  { id: "digital-signage", label: "Digital Signage & Displays" },
  { id: "access-control", label: "Access Control & Security" },
  { id: "power-ups", label: "Power & UPS Solutions" },
  { id: "smart-solutions", label: "Smart IT Solutions" },
];

export const galleryProducts: GalleryProduct[] = [
  {
    id: "product-network-001",
    name: "Managed Network Switch",
    category: "networking",
    image: "/gallery/products/networking/managed-switch.jpg",
    description:
      "Managed switching solution for enterprise and commercial network infrastructure.",
    features: [
      "Network management",
      "Enterprise connectivity",
      "Flexible deployment",
    ],
  },
  {
    id: "product-network-002",
    name: "Wireless Access Point",
    category: "networking",
    image: "/gallery/products/networking/access-point.png",

    images: [
    "/gallery/products/networking/access.png",
    "/gallery/products/networking/tp-link.png",
  ],
    description:
      "Wireless connectivity solution for offices, institutions and commercial spaces.",
    features: [
      "Business Wi-Fi",
      "Centralized deployment",
      "Indoor coverage",
    ],
  },
  {
    id: "product-network-003",
    name: "PoE Network Switch",
    category: "networking",
    image: "/gallery/products/networking/poe-switch.jpg",
    description:
      "Power-over-Ethernet switching for compatible cameras, access points and IP devices.",
    features: [
      "PoE connectivity",
      "Network distribution",
      "IP device support",
    ],
  },
  {
    id: "product-camera-001",
    name: "ANPR Camera",
    category: "surveillance",
    image: "/gallery/products/surveillance/anpr.png",
    images: [
    "/gallery/products/surveillance/anpr1.png",
    "/gallery/products/surveillance/anpr2.jpg",
  ],
    description:
      "Automatic number plate recognition camera solution for vehicle monitoring and access applications.",
    features: [
      "Vehicle monitoring",
      "Number plate recognition",
      "Security integration",
    ],
  },
  {
    id: "product-camera-002",
    name: "IP CCTV Camera",
    category: "surveillance",
    image: "/gallery/products/surveillance/camera1.png",
    images: [
    "/gallery/products/surveillance/camera2.png",
    "/gallery/products/surveillance/camera3.png",
    "/gallery/products/surveillance/camera 4.png",
  ],
    description:
      "Network surveillance camera for security monitoring applications.",
    features: [
      "IP surveillance",
      "Network connectivity",
      "Security monitoring",
    ],
  },
  {
    id: "product-camera-003",
    name: "Network Video Recorder",
    category: "surveillance",
    image: "/gallery/products/surveillance/nvr.jpg",
    description:
      "Centralized recording and management for compatible IP camera systems.",
    features: [
      "Video recording",
      "Camera management",
      "Playback support",
    ],
  },
  {
    id: "product-av-001",
    name: "Video Conferencing System",
    category: "audio-video",
    image: "/gallery/products/audio-video/video-conference.jpg",
    description:
      "Integrated audiovisual conferencing equipment for meeting rooms.",
    features: [
      "Meeting room integration",
      "Audio and video",
      "Collaboration",
    ],
  },
  {
    id: "product-av-002",
    name: "Professional Audio System",
    category: "audio-video",
    image: "/gallery/products/audio-video/audio-system.jpg",
    description:
      "Commercial audio equipment for conference and presentation environments.",
    features: [
      "Clear audio",
      "Commercial installation",
      "AV integration",
    ],
  },
  {
    id: "product-av-003",
    name: "Interactive Display Panel",
    category: "audio-video",
    image: "/gallery/products/audio-video/interactive-panel.jpg",
    description:
      "Interactive display solution for presentations and collaborative spaces.",
    features: [
      "Interactive presentation",
      "Touch interface",
      "Collaboration",
    ],
  },
  {
    id: "product-display-001",
    name: "Digital Signage Display",
    category: "digital-signage",
    image: "/gallery/products/digital-signage/display.jpg",
    description:
      "Digital display solution for advertising and information presentation.",
    features: [
      "Digital content",
      "Commercial display",
      "Information signage",
    ],
  },
  {
    id: "product-display-002",
    name: "Video Display Standee",
    category: "digital-signage",
    image: "/gallery/products/digital-signage/standee.jpg",
    description:
      "Freestanding digital display for promotional content and information.",
    features: [
      "Freestanding design",
      "Video presentation",
      "Commercial use",
    ],
  },
  {
    id: "product-display-003",
    name: "LED Video Wall",
    category: "digital-signage",
    image: "/gallery/products/digital-signage/led-wall.jpg",
    description:
      "Large-format LED display solution for visual communication.",
    features: [
      "Large display",
      "Visual communication",
      "Modular configuration",
    ],
  },
  {
    id: "product-access-001",
    name: "Biometric Access Control",
    category: "access-control",
    image: "/gallery/products/access-control/biometric.jpg",
    description:
      "Biometric access management solution for compatible entry systems.",
    features: [
      "Access management",
      "Biometric authentication",
      "Entry control",
    ],
  },
  {
    id: "product-access-002",
    name: "Smart Door Lock",
    category: "access-control",
    image: "/gallery/products/access-control/smart-lock.jpg",
    description:
      "Electronic locking solution for supported residential and commercial doors.",
    features: [
      "Electronic locking",
      "Access convenience",
      "Smart security",
    ],
  },
  {
    id: "product-ups-001",
    name: "Online UPS System",
    category: "power-ups",
    image: "/gallery/products/power-ups/online-ups.jpg",
    description:
      "Uninterruptible power solution for compatible critical electrical loads.",
    features: [
      "Power backup",
      "Critical equipment",
      "Power continuity",
    ],
  },
  {
    id: "product-smart-001",
    name: "Interactive Information Kiosk",
    category: "smart-solutions",
    image: "/gallery/products/smart-solutions/kiosk.jpg",
    description:
      "Interactive kiosk solution for information, self-service and digital experiences.",
    features: [
      "Interactive interface",
      "Information access",
      "Commercial applications",
    ],
  },
];