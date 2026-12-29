import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { ContactInfoCards } from "@/components/ContactInfoCards";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "تماس با ما",
  description:
    "راه‌های ارتباطی و ارسال پیام به باشگاه تکواندو سونامی برای ثبت‌نام، هماهنگی جلسه تمرینی و پرسش‌ها.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="flex-1">
      <PageHero
        kicker="تماس با ما"
        title="در ارتباط با سونامی"
        description="برای ثبت‌نام، هماهنگی جلسه تمرینی یا پرسیدن سوال‌های خودتان پیام بگذارید."
      />

      <section className="relative overflow-hidden border-t border-[#1c477d]/50 py-14 md:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 right-[4%] h-[360px] w-[360px] rounded-full bg-[#1685e8]/10 blur-3xl" />
          <div className="absolute bottom-0 left-[2%] h-[280px] w-[280px] rounded-full bg-[#ff7900]/10 blur-3xl" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(115deg, transparent 0px, transparent 100px, rgba(54,169,255,0.025) 100px, rgba(54,169,255,0.025) 200px)",
            }}
          />
        </div>
        <div className="container-page relative">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_380px] gap-7 lg:gap-8 items-start">
            <div className="relative overflow-hidden rounded-[28px] border border-[#1c477d] bg-gradient-to-br from-[#0a2c5f] via-[#082d60] to-[#071f45] p-6 md:p-9 shadow-[0_22px_60px_rgba(0,8,18,0.45)]">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-transparent via-[#ff7900] to-transparent" aria-hidden="true" />
              <div className="pointer-events-none absolute -top-16 -left-16 h-44 w-44 rounded-full bg-[#1685e8]/15 blur-3xl" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-start gap-4 mb-7">
                  <span className="w-12 h-12 rounded-2xl border border-[#ff7900]/35 bg-[#3a2410] text-[#ff9633] flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m22 2-7 20-4-9-9-4Z" />
                      <path d="M22 2 11 13" />
                    </svg>
                  </span>
                  <div>
                    <span className="text-xs font-bold text-[#ff9633]">ارتباط مستقیم</span>
                    <h2 className="font-extrabold text-[#ffffff] text-2xl mt-1 mb-2">برای ما پیام بفرستید</h2>
                    <p className="text-[#c5d2e5] text-sm leading-7">پیام شما در سیستم باشگاه ثبت می‌شود و در اسرع وقت بررسی خواهد شد.</p>
                  </div>
                </div>
                <ContactForm />
              </div>
            </div>

            <ContactInfoCards />
          </div>
        </div>
      </section>
    </main>
  );
}