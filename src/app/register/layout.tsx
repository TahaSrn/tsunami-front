import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "ثبت‌نام در باشگاه",
  description:
    "ایجاد حساب کاربری و ثبت‌نام آنلاین در باشگاه تکواندو سونامی.",
  path: "/register",
});

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
