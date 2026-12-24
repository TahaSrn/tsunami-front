import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { ContactInfoCards } from "@/components/ContactInfoCards";

export const metadata: Metadata = {
  title: "تماس با ما | باشگاه تکواندو سونامی",
  description: "اطلاعات تماس و راه‌های ارتباطی با باشگاه تکواندو سونامی.",
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <PageHero
        kicker="تماس با ما"
        title="در ارتباط با سونامی"
        description="برای ثبت‌نام، هماهنگی جلسه تمرینی یا پرسیدن سوال‌های خودتان پیام بگذارید."
      />

      <section className="py-16 md:py-20">
        <div className="container-page grid lg:grid-cols-[1fr_420px] gap-8 items-start">
          <div className="card p-7 md:p-8">
            <h2 className="font-bold text-[#102033] text-xl mb-2">ارسال پیام</h2>
            <p className="text-[#6a7c8d] text-sm mb-6 leading-7">پیام شما در سیستم باشگاه ثبت می‌شود و در اسرع وقت بررسی خواهد شد.</p>
            <ContactForm />
          </div>

          <ContactInfoCards />
        </div>
      </section>
    </main>
  );
}