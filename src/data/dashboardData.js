import {
    HiOutlineHome, HiOutlineSparkles, HiOutlineCollection,
    HiOutlineHeart, HiOutlineClipboardList, HiOutlineCreditCard,
    HiOutlineUser,
  } from "react-icons/hi";
  import { MdOutlineTrackChanges } from "react-icons/md";
  
  export const NAV = [
    { icon: HiOutlineHome, label: "Dashboard", path: "/dashboard" },
    { icon: HiOutlineSparkles, label: "AI Designer", path: "/ai-designer" },
    { icon: HiOutlineCollection, label: "Browse Designs", path: "/browse" },
    { icon: HiOutlineHeart, label: "Favorites", path: "/favorites" },
    { icon: HiOutlineClipboardList, label: "My Orders", path: "/orders" },
    { icon: HiOutlineCreditCard, label: "Wallet", path: "/wallet" },
    { icon: MdOutlineTrackChanges, label: "Track Order", path: "/track" },
    { icon: HiOutlineUser, label: "Profile", path: "/profile" },
  ];
  
  export const TAILORS = [
    { name: "Anjali Tailors", rating: 4.9, dist: "1.2 km", status: "Open", bg: "#EDE9FE", emoji: "👩‍🎨" },
    { name: "Radha Couture", rating: 5.0, dist: "2.8 km", status: "Open", bg: "#FEF3C7", emoji: "👗" },
    { name: "Meera Stitching", rating: 4.8, dist: "3.1 km", status: "Open", bg: "#CCFBF1", emoji: "🧵" },
    { name: "Divya Designs", rating: 4.7, dist: "4.5 km", status: "Busy", bg: "#E0E7FF", emoji: "✨" },
  ];
  
  export const DESIGNS = [
    { name: "Puff Sleeve Blouse", price: "₹800", orders: "104 orders", badge: "Trending", badgeC: "#7C5CFC", badgeBg: "#EDE9FE", emoji: "🌸", grad: "135deg, #F3EEFF 0%, #FCE7F3 100%" },
    { name: "Pearl Neck Blouse", price: "₹1,200", orders: "60 orders", badge: "New", badgeC: "#6366F1", badgeBg: "#E0E7FF", emoji: "💎", grad: "135deg, #E0E7FF 0%, #EDE9FE 100%" },
    { name: "Embroidered Kurti", price: "₹950", orders: "37 orders", badge: "Popular", badgeC: "#EC4899", badgeBg: "#FCE7F3", emoji: "🪷", grad: "135deg, #FCE7F3 0%, #FDF2F8 100%" },
    { name: "Silk Saree Blouse", price: "₹1,100", orders: "73 orders", badge: "Festive", badgeC: "#F59E0B", badgeBg: "#FEF3C7", emoji: "🌟", grad: "135deg, #FEF9C3 0%, #FEF3C7 100%" },
  ];
  
  export const STATS = [
    {
      label: "Active Orders",
      value: "2",
      sub: "In progress",
      icon: "🔄",
      vColor: "#7C3AED",
      navigateTo: "/orders",
      tab: "Active",
      active: true
    },
    {
      label: "Completed",
      value: "12",
      sub: "All time",
      icon: "✅",
      vColor: "#10B981",
      navigateTo: "/orders",
      tab: "Completed",
      active: false
    },
    {
      label: "Saved Designs",
      value: "8",
      sub: "In wishlist",
      icon: "❤️",
      vColor: "#EF4444",
      navigateTo: "/trending-designs",
      active: false
    },
    {
      label: "Wallet",
      value: "₹500",
      sub: "Available",
      icon: "💳",
      vColor: "#F59E0B",
      navigateTo: "/profile",  // Points to Profile page
      active: false
    }
  ];

  export const QUICK = [
    { label: "AI Design\nAssistant", emoji: "✨", bg: "#EDE9FE", c: "#7C5CFC" },
    { label: "Browse\nCatalog", emoji: "🗂️", bg: "#ECFDF5", c: "#10B981" },
    { label: "Track\nOrder", emoji: "📍", bg: "#E0F2FE", c: "#0EA5E9" },
    { label: "Find\nTailor", emoji: "✂️", bg: "#FFFBEB", c: "#F59E0B" },
  ];
  
  export const ORDERS = [
    {
      id: "ORD-2024-001",
      name: "Designer Blouse with Pearl Work",
      tailor: "Anjali Tailors",
      eta: "2 days",
      status: "In Progress",
      sC: "#7C5CFC",
      sBg: "#EDE9FE",
      progress: 80,
      steps: ["Confirmed", "Pickup", "Stitching", "Delivery"],
      done: 3,
      emoji: "💎",
      eBg: "#E0E7FF",
    },
    {
      id: "ORD-2024-002",
      name: "Simple Cotton Blouse",
      tailor: "Meera Stitching",
      eta: "8 days",
      status: "Pickup Scheduled",
      sC: "#0EA5E9",
      sBg: "#E0F2FE",
      progress: 20,
      steps: ["Confirmed", "Pickup", "Stitching", "Delivery"],
      done: 1,
      emoji: "🌸",
      eBg: "#FCE7F3",
    },
  ];
  
  export const AI_PICKS = [
    { label: "Trending", emoji: "🌸", bg: "#FDF2F8" },
    { label: "Top Pick", emoji: "⭐", bg: "#FFFBEB" },
    { label: "Festive", emoji: "🎉", bg: "#EDE9FE" },
  ];