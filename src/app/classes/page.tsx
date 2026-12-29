import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ClassesList } from "@/components/ClassesList";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "کلاس‌ها",
  description:
    "مشاهده کلاس‌های تکواندو باشگاه سونامی برای کودکان، نوجوانان، بانوان و بزرگسالان به همراه برنامه تمرین و شهریه.",
  path: "/classes",
});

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

          <div className="mt-10 bg-[#0e2f66] border border-[#1c477d] rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h2 className="font-bold text-[#bfe0ff] mb-1">نمی‌دانید کدام کلاس مناسب شماست؟</h2>
              <p className="text-sm text-[#b9cbe3] leading-7"><Link href="/contact" className="font-bold text-[#7cc0ff] hover:underline">با ما تماس بگیرید</Link> یا ابتدا ثبت‌نام کنید؛ بعد از ورود می‌توانید کلاس مورد نظر را انتخاب و شهریه خود را در پنل کاربری ثبت کنید.</p>
            </div>
            <Link href="/register" className="btn-primary !bg-[#1255b5] !shadow-none hover:!bg-[#0e4a9e] shrink-0">ایجاد حساب کاربری</Link>
          </div>
        </div>
      </section>
    </main>
  );
}