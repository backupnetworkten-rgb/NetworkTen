import type {
  GalleryProduct,
  ProductCategory,
} from "@/types/galleryProduct";

/* PRODUCT CATEGORIES */

export const productCategories: {
  id: ProductCategory;
  label: string;
}[] = [
  {
    id: "access-point",
    label: "Access Point",
  },
  {
    id: "audio-video",
    label: "Audio & Video",
  },
  {
    id: "networking",
    label: "Networking",
  },
  {
    id: "surveillance",
    label: "Surveillance",
  },
];

/* ==========================================
   IMAGE BASE PATH
   ========================================== */

const BASE_PATH = "/gallery/products";

/* ==========================================
   ACCESS POINT PRODUCTS
   ========================================== */

const accessPointProducts: GalleryProduct[] = [
  {
    id: "access-point-001",

    name: "HPE Instant On AP21",

    category: "access-point",

    image: `${BASE_PATH}/access-point/access-point.png`,

    description:
      "Professional wireless access point for reliable network connectivity.",

    layout: "normal",
  },

  {
    id: "access-point-002",

    name: "HPE Instant On AP22",

    category: "access-point",

    image: `${BASE_PATH}/access-point/access.png`,

    description:
      "Wireless networking solution for commercial and enterprise environments.",

    layout: "normal",
  },

  // // --- Added Access Point Products ---
  // {
  //   id: "access-point-003",
  //   name: "NetworkTen Ceiling Wi-Fi Access Point",
  //   category: "access-point",
  //   image: `${BASE_PATH}/access-point/ap-ceiling.png`,
  //   description:
  //     "Dual-band ceiling-mounted access point for high-density office and retail coverage.",
  //   features: ["Dual-Band Wi-Fi", "PoE Powered", "Ceiling Mount"],
  //   layout: "normal",
  // },
  // {
  //   id: "access-point-004",
  //   name: "NetworkTen Outdoor Wireless Access Point",
  //   category: "access-point",
  //   image: `${BASE_PATH}/access-point/ap-outdoor.png`,
  //   description:
  //     "Weather-resistant wireless access point for campus, courtyard, and perimeter links.",
  //   features: ["Weatherproof Enclosure", "Long-Range Coverage"],
  //   layout: "wide",
  // },
];

/* ==========================================
   AUDIO AND VIDEO PRODUCTS
   ========================================== */

const audioVideoProducts: GalleryProduct[] = [
  // Add audio and video products here.

  // --- Added Audio & Video Products ---
  // {
  //   id: "audio-video-001",
  //   name: "NetworkTen HDMI Matrix & Extender Kit",
  //   category: "audio-video",
  //   image: `${BASE_PATH}/audio-video/hdmi-extender.png`,
  //   description:
  //     "High-definition signal distribution solution for conference rooms and control centers.",
  //   features: ["4K Signal Support", "Low-Latency Transmission"],
  //   layout: "normal",
  // },
  // {
  //   id: "audio-video-002",
  //   name: "NetworkTen Commercial PA & Ceiling Speaker",
  //   category: "audio-video",
  //   image: `${BASE_PATH}/audio-video/ceiling-speaker.png`,
  //   description:
  //     "Flush-mount audio speaker for announcements and background sound in commercial spaces.",
  //   features: ["Clear Voice Projection", "Flush Mount"],
  //   layout: "normal",
  // },
  // {
  //   id: "audio-video-003",
  //   name: "NetworkTen Video Wall Controller",
  //   category: "audio-video",
  //   image: `${BASE_PATH}/audio-video/video-wall.png`,
  //   description:
  //     "Multi-display routing hardware for monitoring walls and signage installations.",
  //   features: ["Multi-Screen Layout", "24/7 Operation"],
  //   layout: "wide",
  // },
  
  {
    id: "audio-video-004",
    name: "Indoor Seamless LED Video Wall",
    category: "audio-video",
    image: `${BASE_PATH}/audio-video/10.jpg`,
    description:
      "Large-format indoor seamless LED video wall engineered for conference rooms, auditoriums, and commercial display installations.",
    features: [
      "Seamless Bezel-Free Display",
      "Large-Format Commercial Panel",
      "Direct PC / HDMI Signal Input",
    ],
    layout: "normal",
  },

  {
    id: "audio-video-005",
    name: "Auditorium LED Video Wall & Ceiling Speaker Setup",
    category: "audio-video",
    image: `${BASE_PATH}/audio-video/9.jpg`,
    description:
      "Integrated commercial audio-visual installation combining a large-format LED video wall, ceiling-mounted PA speakers, and a secondary mobile display.",
    features: [
      "Seamless LED Video Wall",
      "Ceiling-Mounted Commercial Audio",
      "Acoustic Wall Treatment",
      "Secondary Rolling Display",
    ],
    images: [
      `${BASE_PATH}/audio-video/led-video-wall.png`,
      `${BASE_PATH}/audio-video/auditorium-av-setup.png`,
    ],
    layout: "normal",
  },

  {
    id: "audio-video-006",
    name: "Onetouch A4 & OU4 Video Door Phone Kit",
    category: "audio-video",
    image: `${BASE_PATH}/audio-video/A4.jfif`,
    description:
      "Smart HD video door phone kit featuring the A4 indoor touchscreen monitor and OU4 outdoor video doorbell unit.",
    features: [
      "HD Video Door Phone System",
      "A4 Indoor Monitor & OU4 Doorbell",
      "Two-Way Audio & Video Intercom",
    ],
    layout: "tall",
  },

  {
    id: "audio-video-007",
    name: "Onetouch A3 7\" HD Touch Video Door Phone",
    category: "audio-video",
    image: `${BASE_PATH}/audio-video/A3.png`,
    description:
      "7-inch HD touch video door phone with a 2MP outdoor camera, night vision, two-way intercom, and remote unlock support.",
    features: [
      "7\" HD Touch Screen",
      "2MP Camera",
      "Unlock Function",
      "Two-Way Intercom & Night Vision",
    ],
    layout: "normal",
  },

  {
    id: "audio-video-008",
    name: "Optoma Digital Projector",
    category: "audio-video",
    image: `${BASE_PATH}/audio-video/optoma.png`,
    description:
      "Commercial digital projector with a compact black chassis and top-mounted controls for conference rooms, classrooms, and presentations.",
    features: [
      "Bright Commercial Projection",
      "Compact Louvered Design",
      "Top-Panel Focus & Controls",
    ],
    layout: "wide",
  },
]

/* ==========================================
   NETWORKING PRODUCTS
   ========================================== */

const networkingProducts: GalleryProduct[] = [
  {
    id: "networking-001",

    name: "NetworkTen Fast Ethernet PoE Switch",

    category: "networking",

    image: `${BASE_PATH}/networking/poe1.png`,

    description:
      "Professional Fast Ethernet PoE networking solution.",

    layout: "wide",
  },

  {
    id: "networking-002",

    name: "NetworkTen Gigabit PoE Switch",

    category: "networking",

    image: `${BASE_PATH}/networking/poe2.png`,

    description:
      "Gigabit networking solution with Power over Ethernet connectivity.",

    layout: "normal",
  },

  {
    id: "networking-003",

    name: "TP-Link Omada Network Switch",

    category: "networking",

    image: `${BASE_PATH}/networking/poe.png`,

    description:
      "Professional network switch for commercial networking infrastructure.",

    layout: "wide",
  },

  // --- Added Networking Products ---
  // {
  //   id: "networking-004",
  //   name: "NetworkTen Managed Rackmount PoE Switch",
  //   category: "networking",
  //   image: `${BASE_PATH}/networking/rack-poe-switch.png`,
  //   description:
  //     "Rack-mountable switch with VLAN support and PoE budget for IP cameras and APs.",
  //   features: ["Rackmount", "VLAN Support", "PoE+ Output"],
  //   layout: "wide",
  // },
  // {
  //   id: "networking-005",
  //   name: "NetworkTen Fiber Media Converter",
  //   category: "networking",
  //   image: `${BASE_PATH}/networking/fiber-converter.png`,
  //   description:
  //     "Copper-to-fiber transceiver unit for long-distance building-to-building links.",
  //   features: ["EMI Immunity", "Plug-and-Play"],
  //   layout: "normal",
  // },
  // {
  //   id: "networking-006",
  //   name: "NetworkTen Structured Patch Panel & Rack",
  //   category: "networking",
  //   image: `${BASE_PATH}/networking/patch-panel.png`,
  //   description:
  //     "Organized cabling hardware for clean server room and IDF closet terminations.",
  //   features: ["High-Density Ports", "Cable Management"],
  //   layout: "tall",
  // },

  {
    id: "networking-007",
    name: "Brother DCP-T730DW Ink Tank Printer",
    category: "networking",
    image: `${BASE_PATH}/networking/brother.png`,
    description:
      "Wireless all-in-one color ink tank printer with front-facing refillable CMYK tanks, automatic document feeder, and copy/scan controls.",
    features: [
      "Wi-Fi Connectivity",
      "Front-Facing Refillable Ink Tanks",
      "Print, Scan & Copy Functions",
      "Integrated Document Feeder",
    ],
    layout: "normal",
  },
];

/* ==========================================
   SURVEILLANCE PRODUCTS
   ========================================== */

const surveillanceProducts: GalleryProduct[] = [
  {
    id: "surveillance-001",

    name: "IP Surveillance Camera",

    category: "surveillance",

    image: `${BASE_PATH}/surveillance/camera1.png`,

    description:
      "Professional IP surveillance camera for security and monitoring.",

    layout: "normal",
  },

  {
    id: "surveillance-002",

    name: "Smart Indoor CCTV Camera",

    category: "surveillance",

    image: `${BASE_PATH}/surveillance/camera2.png`,

    description:
      "Compact surveillance solution for indoor security and monitoring.",

    layout: "normal",
  },

  {
    id: "surveillance-003",

    name: "Wireless Outdoor CCTV Camera",

    category: "surveillance",

    image: `${BASE_PATH}/surveillance/camera3.png`,

    description:
      "Wireless surveillance solution for outdoor security installations.",

    layout: "normal",
  },

  {
    id: "surveillance-004",

    name: "Outdoor Surveillance Camera",

    category: "surveillance",

    image: `${BASE_PATH}/surveillance/camera 4.png`,

    description:
      "Professional outdoor surveillance solution for security and monitoring.",

    layout: "normal",
  },

  {
    id: "surveillance-005",

    name: "ANPR Surveillance Camera",

    category: "surveillance",

    image: `${BASE_PATH}/surveillance/anpr.png`,

    description:
      "Surveillance camera intended for automatic number plate recognition applications.",

    layout: "wide",
  },

  // --- Added Surveillance Products ---
  // {
  //   id: "surveillance-006",
  //   name: "NetworkTen Network Video Recorder (NVR)",
  //   category: "surveillance",
  //   image: `${BASE_PATH}/surveillance/nvr.png`,
  //   description:
  //     "Multi-channel recording appliance for centralized IP camera storage and playback.",
  //   features: ["Multi-Channel Recording", "Remote Playback"],
  //   layout: "wide",
  // },
  // {
  //   id: "surveillance-007",
  //   name: "NetworkTen PTZ Dome Camera",
  //   category: "surveillance",
  //   image: `${BASE_PATH}/surveillance/ptz-dome.png`,
  //   description:
  //     "Pan-tilt-zoom surveillance dome for wide-area tracking and preset patrols.",
  //   features: ["Pan / Tilt / Zoom", "IR Night Vision"],
  //   layout: "large",
  // },

  {
    id: "surveillance-008",
    name: "EZVIZ 4G Solar Pan-Tilt Surveillance Camera",
    category: "surveillance",
    image: `${BASE_PATH}/surveillance/solar.png`,
    description:
      "Solar-powered 4G cellular outdoor pan-tilt security camera with integrated spotlights and bracket-mounted charging panel for off-grid sites.",
    features: [
      "4G Cellular Connectivity",
      "Integrated Solar Panel",
      "Pan-Tilt Outdoor Housing",
      "Dual Spotlights & Motion Sensor",
    ],
    layout: "tall",
  },

  {
    id: "surveillance-009",
    name: "EZVIZ Smart Keypad & Fingerprint Door Lock",
    category: "surveillance",
    image: `${BASE_PATH}/surveillance/smart.png`,
    description:
      "Digital smart door lock with integrated touch keypad, card reader, doorbell button, and handle-mounted fingerprint sensor.",
    features: [
      "Fingerprint & Keypad Entry",
      "Card Access Support",
      "Integrated Doorbell Button",
    ],
    layout: "normal",
  },

  {
    id: "surveillance-010",
    name: "eSSL Facial Recognition Time & Attendance Terminal",
    category: "surveillance",
    image: `${BASE_PATH}/surveillance/face.png`,
    description:
      "Biometric time and attendance terminal with fast facial recognition and anti-spoofing for offices, colleges, factories, and hospitals.",
    features: [
      "Facial Recognition",
      "Anti-Spoofing Protection",
      "Fast Recognition",
    ],
    layout: "wide",
  },

  {
    id: "surveillance-011",
    name: "EZVIZ LT70 Smart Lock",
    category: "surveillance",
    image: `${BASE_PATH}/surveillance/digital.png`,
    description:
      "Smart door lock featuring multiple unlocking methods, mobile app remote management, and integration with EZVIZ cameras.",
    features: [
      "Multiple Unlocking Methods",
      "App Remote Management",
      "EZVIZ Camera Integration",
    ],
    layout: "normal",
  },
];

/* ==========================================
   COMBINE ALL PRODUCTS
   ========================================== */

export const galleryProducts: GalleryProduct[] = [
  ...accessPointProducts,
  ...audioVideoProducts,
  ...networkingProducts,
  ...surveillanceProducts,
];