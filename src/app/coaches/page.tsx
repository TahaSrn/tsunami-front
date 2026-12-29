import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "درباره استاد",
  description:
    "آشنایی با استاد نسترن احمدی، استاد و مسئول آموزش باشگاه تکواندو سونامی و سبک تمرین ایشان.",
  path: "/coaches",
});

const coachJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#coach-nastaran-ahmadi`,
  name: "نسترن احمدی",
  jobTitle: "استاد و مسئول آموزش تکواندو",
  worksFor: { "@id": `${SITE_URL}/#club` },
  image: `${SITE_URL}/coach.webp`,
  url: `${SITE_URL}/coaches`,
  description: `استاد و مسئول آموزش در ${SITE_NAME}.`,
  inLanguage: "fa-IR",
};

export default function CoachesPage() {
  return (
    <main className="flex-1">
      <JsonLd data={coachJsonLd} />
      <PageHero
        kicker="درباره استاد"
        title="استاد نسترن احمدی"
        description="استاد باشگاه تکواندو سونامی و همراه ورزشکاران در مسیر یادگیری، انضباط و پیشرفت."
      />

      <section className="py-16 md:py-20">
        <div className="container-page max-w-5xl">
          <div className="card overflow-hidden">
            <div className="grid lg:grid-cols-[340px_1fr]">
              <div className="bg-[#082044] border-b lg:border-b-0 lg:border-l border-[#1c477d] p-8 md:p-10 flex flex-col items-center text-center justify-center">
                <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden mb-6 shadow-xl ring-4 ring-white ring-offset-4 ring-offset-[#0e2f66]">
                  <Image
                    src="/coach.webp"
                    alt="استاد نسترن احمدی"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 176px, 208px"
                    loading="lazy"
                  />
                </div>
                <h2 className="font-extrabold text-[#ffffff] text-2xl mb-2">نسترن احمدی</h2>
                <p className="text-[#ff7900] font-bold mb-5">استاد باشگاه تکواندو سونامی</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {[
                    "مربی رسمی فدراسیون تکواندو",
                    "داور رسمی کیوروگی فدراسیون تکواندو",
                    "داور رسمی هان مادانگ فدراسیون تکواندو",
                    "دارنده کمربند مشکی دان ۵",
                    "دارنده دان ۴ کوکیوان جهانی",
                  ].map((badge) => (
                    <span key={badge} className="bg-[#082d60] text-[#c5d2e5] text-xs font-bold px-3 py-2 rounded-xl border border-[#1c477d] leading-5 text-center">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-8 md:p-10">
                <span className="section-kicker">معرفی</span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-[#ffffff] mb-5">درباره استاد نسترن احمدی</h3>

                <div className="space-y-4 text-[#c5d2e5] leading-9 text-[1rem]">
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
              <div key={item} className="flex items-start gap-3 bg-[#082d60] border border-[#1c477d] rounded-2xl px-5 py-4 shadow-sm">
                <span className="w-7 h-7 rounded-full bg-[#0e2f66] text-[#36a9ff] flex items-center justify-center shrink-0 mt-0.5">
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 12 4 4 10-10"/></svg>
                </span>
                <span className="text-sm text-[#c5d2e5] leading-7 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
