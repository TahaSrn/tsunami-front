import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/lib/auth";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ScrollReveal } from "@/components/ScrollReveal";
import { RouteLoadingScreen } from "@/components/RouteLoadingScreen";

const vazir = localFont({
  src: [
    { path: "../fonts/vazir/Vazir-Light-FD.woff2", weight: "300", style: "normal" },
    { path: "../fonts/vazir/Vazir-FD.woff2", weight: "400", style: "normal" },
    { path: "../fonts/vazir/Vazir-Medium-FD.woff2", weight: "500", style: "normal" },
    { path: "../fonts/vazir/Vazir-Bold-FD.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: "باشگاه تکواندو سونامی | Tsunami Taekwondo",
  description:
    "باشگاه تکواندو سونامی — آموزش حرفه‌ای تکواندو برای همه سنین. ثبت‌نام آنلاین، مدیریت پروفایل و پرداخت شهریه.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={`${vazir.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#06152f] text-[#ffffff] antialiased">
        <AuthProvider>
          <RouteLoadingScreen />
          <ScrollToTop />
          <ScrollReveal />
          <Toaster
            position="top-center"
            toastOptions={{
              style: { fontFamily: "var(--font-vazir), sans-serif", direction: "rtl" },
            }}
          />
          <Header />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
