import {
  LiaBedSolid,
  LiaWineGlassSolid,
  LiaSpaSolid,
  LiaSwimmingPoolSolid,
  LiaUsersSolid,
  LiaConciergeBellSolid,
} from "react-icons/lia";

export const navLinks = [
  { label: "About Us", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  {
    label: "Services",
    href: "/services",
    subLinks: [
      { label: "Gastrobar", href: "/services/gastrobar" },
      { label: "Fitness & SPA", href: "/services/spa" },
      { label: "Meetings & Events", href: "/services/meetings" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "News", href: "/news" },
  { label: "Contacts", href: "/contacts" },
  { label: "Reviews", href: "/reviews" },
];

export interface NewsItem {
  id: string;
  date: string;
  image: string;
  pdfUrl?: string;
}

export const newsItems: NewsItem[] = [
  {
    id: "smart-in-room-service",
    date: "2026-01-01",
    image: "/news/ohu-news-3.png",
  },
  {
    id: "quality-management-cert",
    date: "2025-09-05",
    image: "/images/hotel/general/ohu-hotel.webp",
    pdfUrl: "/news/ohu-news-2.pdf",
  },
  {
    id: "food-safety-cert",
    date: "2025-09-10",
    image: "/images/hotel/general/breakfast.webp",
    pdfUrl: "/news/ohu-news-1.pdf",
  },
];

export const stats = [
  { num: "87", key: "rooms" },
  { num: "4", key: "dining" },
  { num: "★★★", key: "stars" },
  { num: "∞", key: "views" },
];

// Room type IDs come from the Hope API for hotel 507099.
// NOTE: 5037970/5037971 mapping (deluxe-triple / lux) is inferred from booking-rules
// ordering — verify against the Exely extranet.
// TODO: replace the shared room.webp placeholder with real photos of each room type.
export const roomCategories = [
  {
    id: "standard-single",
    label: "Standard Single Room",
    hopenId: 5037967,
    mainImage: "/images/hotel/general/room.webp",
    images: ["/images/hotel/general/room.webp"],
  },
  {
    id: "standard-twin",
    label: "Standard Twin Room",
    hopenId: 5037968,
    bestseller: true,
    mainImage: "/images/hotel/general/room.webp",
    images: ["/images/hotel/general/room.webp"],
  },
  {
    id: "standard-triple",
    label: "Standard Triple Room",
    hopenId: 5037969,
    mainImage: "/images/hotel/general/room.webp",
    images: ["/images/hotel/general/room.webp"],
  },
  {
    id: "deluxe-triple",
    label: "Deluxe Triple Room",
    hopenId: 5037970,
    mainImage: "/images/hotel/general/room.webp",
    images: ["/images/hotel/general/room.webp"],
  },
  {
    id: "lux",
    label: "Suite",
    hopenId: 5037971,
    mainImage: "/images/hotel/general/room.webp",
    images: ["/images/hotel/general/room.webp"],
  },
  {
    id: "conference",
    label: "Conference Hall",
    mainImage: "/images/hotel/conference-rooms/32-person/1.webp",
    images: [
      "/images/hotel/conference-rooms/32-person/1.webp",
      "/images/hotel/conference-rooms/22-person/1.webp",
      "/images/hotel/conference-rooms/52-person/1.webp",
    ],
  },
];

export const generalGallery = [
  "/images/hotel/general/ohu-hotel.webp",
  "/images/hotel/general/pool.webp",
  "/images/hotel/general/spa.webp",
  "/images/hotel/general/breakfast.webp",
  "/images/hotel/general/room.webp",
];

export const servicesItems = [
  {
    icon: <LiaWineGlassSolid />,
    key: "gastrobar",
    href: "/services/gastrobar",
  },
  {
    icon: <LiaSpaSolid />,
    key: "spa",
    href: "/services/spa",
  },
  {
    icon: <LiaUsersSolid />,
    key: "meetings",
    href: "/services/meetings",
  },
  {
    icon: <LiaBedSolid />,
    key: "amenities",
    href: "/services",
  },
  {
    icon: <LiaConciergeBellSolid />,
    key: "guest_services",
    href: "/services",
  },
  {
    icon: <LiaSwimmingPoolSolid />,
    key: "pool",
    href: "/services/spa",
  },
];
