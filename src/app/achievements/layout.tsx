import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "افتخارات | باشگاه تکواندو سونامی",
  description: "عکس گروهی و معرفی پرافتخارترین ورزشکاران باشگاه تکواندو سونامی، مدال‌ها و رده‌های کمربندی آن‌ها.",
};

export default function AchievementsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
