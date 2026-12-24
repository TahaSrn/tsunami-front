import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "درباره استاد | باشگاه تکواندو سونامی",
  description: "آشنایی با استاد نسترن احمدی، استاد باشگاه تکواندو سونامی.",
};

export default function CoachesPage() {
  return (
    <main className="flex-1">
      <PageHero
        kicker="درباره استاد"
        title="استاد نسترن احمدی"
        description="استاد باشگاه تکواندو سونامی و همراه ورزشکاران در مسیر یادگیری، انضباط و پیشرفت."
      />

      <section className="py-16 md:py-20">
        <div className="container-page max-w-5xl">
          <div className="card overflow-hidden">
            <div className="grid lg:grid-cols-[340px_1fr]">
              <div className="bg-[#f4f9f8] border-b lg:border-b-0 lg:border-l border-[#e6eeec] p-8 md:p-10 flex flex-col items-center text-center justify-center">
                <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden mb-6 shadow-xl ring-4 ring-white ring-offset-4 ring-offset-[#e6f3f1]">
                  <Image
                    src="/coach.png"
                    alt="استاد نسترن احمدی"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 176px, 208px"
                    priority
                  />
                </div>
                <h2 className="font-extrabold text-[#102033] text-2xl mb-2">نسترن احمدی</h2>
                <p className="text-[#1a9e8f] font-bold mb-5">استاد باشگاه تکواندو سونامی</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="bg-white text-[#5a6d7f] text-xs font-bold px-3 py-2 rounded-full border border-[#e3ebea]">تکواندو</span>
                  <span className="bg-white text-[#5a6d7f] text-xs font-bold px-3 py-2 rounded-full border border-[#e3ebea]">آموزش حرفه‌ای</span>
                  <span className="bg-white text-[#5a6d7f] text-xs font-bold px-3 py-2 rounded-full border border-[#e3ebea]">همه رده‌های سنی</span>
                </div>
              </div>

              <div className="p-8 md:p-10">
                <span className="section-kicker">معرفی</span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-[#0c223a] mb-5">درباره استاد نسترن احمدی</h3>

                <div className="space-y-4 text-[#5f7182] leading-9 text-[1rem]">
                  <p>
                    استاد نسترن احمدی، استاد و مسئول آموزش در باشگاه تکواندو سونامی است. او با تمرکز بر آموزش اصولی، نظم ورزشی و تقویت اعتمادبه‌نفس، فضای تمرین را به گونه‌ای مدیریت می‌کند که هر ورزشکار بتواند متناسب با سن و سطح توانایی خود پیشرفت کند.
                  </p>
                  <p>
                    در کلاس‌های ایشان، یادگیری تکنیک‌های پایه و پیشرفته تکواندو در کنار افزایش آمادگی جسمانی، تمرکز ذهنی و رعایت اخلاق ورزشی انجام می‌شود. هدف از این سبک آموزش، رشد مرحله‌به‌مرحله ورزشکاران و ایجاد علاقه پایدار به ورزش و سبک زندگی سالم است.
                  </p>
                  <p>
                    باشگاه سونامی زیر نظر استاد نسترن احمدی پذیرای علاقه‌مندان در رده‌های سنی مختلف است و تلاش می‌کند برای هر فرد مسیر تمرینی مناسب، انگیزه‌بخش و استاندارد فراهم کند.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/classes" className="btn-primary !shadow-none">مشاهده کلاس‌ها</Link>
                  <Link href="/contact" className="btn-secondary">تماس با باشگاه</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-5">
            {[
              "آموزش اصولی و گام‌به‌گام تکنیک‌ها",
              "تقویت انضباط، تمرکز و اعتمادبه‌نفس",
              "برنامه تمرینی متناسب با سطح هر ورزشکار",
              "محیطی امن، محترمانه و انگیزه‌بخش",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 bg-white border border-[#e8edf2] rounded-2xl px-5 py-4 shadow-sm">
                <span className="w-7 h-7 rounded-full bg-[#e6f7f5] text-[#1a9e8f] flex items-center justify-center shrink-0 mt-0.5">
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 12 4 4 10-10"/></svg>
                </span>
                <span className="text-sm text-[#40566a] leading-7 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
