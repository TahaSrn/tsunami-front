import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "افتخارات",
  description:
    "عکس گروهی و معرفی افتخارات و ورزشکاران باشگاه تکواندو سونامی، مدال‌ها و رده‌های کمربندی آن‌ها.",
  path: "/achievements",
});

export default function AchievementsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
