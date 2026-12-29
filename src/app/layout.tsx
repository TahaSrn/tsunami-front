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
import { JsonLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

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
  metadataBase: new URL("https://sunamitkd.ir"),
  title: {
    default: "باشگاه تکواندو سونامی | آموزش حرفه‌ای تکواندو",
    template: "%s | باشگاه تکواندو سونامی",
  },
  description:
    "باشگاه تکواندو سونامی زیر نظر استاد نسترن احمدی؛ آموزش حرفه‌ای تکواندو برای کودکان، نوجوانان، بانوان و بزرگسالان با ثبت‌نام آنلاین، مدیریت پروفایل و پرداخت شهریه.",
  keywords: [
    "باشگاه تکواندو سونامی",
    "تکواندو",
    "آموزش تکواندو",
    "کلاس تکواندو کودکان",
    "کلاس تکواندو بانوان",
    "استاد نسترن احمدی",
    "ثبت نام تکواندو",
    "Tsunami Taekwondo",
  ],
  authors: [{ name: "باشگاه تکواندو سونامی" }],
  creator: "باشگاه تکواندو سونامی",
  publisher: "باشگاه تکواندو سونامی",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "باشگاه تکواندو سونامی | آموزش حرفه‌ای تکواندو",
    description:
      "آموزش حرفه‌ای تکواندو برای همه سنین در باشگاه تکواندو سونامی با ثبت‌نام آنلاین و پیگیری شهریه.",
    url: "https://sunamitkd.ir",
    siteName: "باشگاه تکواندو سونامی",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/tsunami-hero.webp",
        width: 1344,
        height: 756,
        alt: "تمرین تکواندو در باشگاه سونامی",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "باشگاه تکواندو سونامی | آموزش حرفه‌ای تکواندو",
    description: "آموزش حرفه‌ای تکواندو برای همه سنین در باشگاه تکواندو سونامی.",
    images: ["/tsunami-hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "P_jwLQCh5hAiqW-FL-8QPQhsTey7c0ZuZRkBBM4eV6g",
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "fa-IR",
      publisher: { "@id": `${SITE_URL}/#club` },
    },
    {
      "@type": "SportsClub",
      "@id": `${SITE_URL}/#club`,
      url: SITE_URL,
      name: SITE_NAME,
      description:
        "باشگاه تکواندو سونامی زیر نظر استاد نسترن احمدی؛ آموزش حرفه‌ای تکواندو برای کودکان، نوجوانان، بانوان و بزرگسالان.",
      logo: `${SITE_URL}/s-logo.webp`,
      image: `${SITE_URL}/tsunami-hero.webp`,
      telephone: "+989309519502",
      sport: "تکواندو",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa-IR" dir="rtl" className={`${vazir.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#06152f] text-[#ffffff] antialiased">
        <JsonLd data={siteJsonLd} />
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
