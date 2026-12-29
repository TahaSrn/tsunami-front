import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "ورود به حساب",
  description:
    "ورود به حساب کاربری باشگاه تکواندو سونامی برای مشاهده پروفایل، کلاس‌ها و شهریه.",
  path: "/login",
});

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
