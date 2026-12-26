export type ClassItem = {
  id: string;
  title: string;
  level: string;
  coach: string;
  days: string;
  time: string;
  capacity: number;
  enrolled?: number;
  enrolledCount?: number;
  remaining?: number;
  price: number;
  feeType?: "monthly" | "session";
  ageRange: string;
  description: string;
  color: string;
};

export const BELTS = [
  "سفید",
  "زرد",
  "سبز",
  "آبی",
  "قرمز",
  "مشکی دان ۱",
  "مشکی دان ۲",
  "مشکی دان ۳",
  "مشکی دان ۴",
  "مشکی دان ۵",
];