import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ClassesList } from "@/components/ClassesList";

export const metadata: Metadata = {
  title: "کلاس‌ها | باشگاه تکواندو سونامی",
  description: "مشاهده کلاس‌های تکواندو کودکان، نوجوانان، بانوان و بزرگسالان.",
};

export default function ClassesPage() {
  return (
    <main className="flex-1">
      <PageHero
        kicker="برنامه تمرین"
        title="کلاس‌های باشگاه سونامی"
        description="کلاس مناسب سن و سطح خود را پیدا کنید. برای ثبت‌نام وارد پنل کاربری شوید."
      />

      <section className="py-16 md:py-20">
        <div className="container-page">
          <ClassesList />

          <div className="mt-10 bg-[#eef6f5] border border-[#d7ece9] rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-[#134e48] mb-1">نمی‌دانید کدام کلاس مناسب شماست؟</h3>
              <p className="text-sm text-[#3f6f6a] leading-7">با ما تماس بگیرید یا ابتدا ثبت‌نام کنید؛ بعد از ورود می‌توانید کلاس مورد نظر را انتخاب و شهریه خود را در پنل کاربری ثبت کنید.</p>
            </div>
            <Link href="/register" className="btn-primary !bg-[#1a9e8f] !shadow-none hover:!bg-[#168a7d] shrink-0">ایجاد حساب کاربری</Link>
          </div>
        </div>
      </section>
    </main>
  );
}