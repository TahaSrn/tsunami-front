import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "درباره ما",
  description:
    "آشنایی با باشگاه تکواندو سونامی، اهداف، ارزش‌ها و امکانات تمرین تکواندو برای کودکان، نوجوانان، بانوان و بزرگسالان.",
  path: "/about",
});

const benefits = [
  {
    title: "استاد حرفه‌ای",
    text: "تمرین زیر نظر استاد دارای مدرک فدراسیون و سابقه قهرمانی.",
    accent: "#36a9ff",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="9" r="5" /><path d="m8.5 13.5-1.5 7 5-3 5 3-1.5-7" />
      </svg>
    ),
  },
  {
    title: "کلاس برای همه سنین",
    text: "از کودکان تا بزرگسالان، برنامه اختصاصی برای هر گروه سنی.",
    accent: "#ff7900",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "پیشرفت تضمینی",
    text: "برنامه‌ریزی منظم، ارزیابی دوره‌ای و مسیر روشن تا کمربند بعدی.",
    accent: "#1685e8",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 17 6-6 4 4 8-8" /><path d="M14 7h7v7" />
      </svg>
    ),
  },
  {
    title: "محیطی امن و منظم",
    text: "فضای استاندارد، رعایت اصول ایمنی و توجه به رشد اخلاقی ورزشکار.",
    accent: "#ff9633",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const values = [
  { k: "انضباط", d: "پایه هر پیشرفت واقعی، تعهد و نظم است." },
  { k: "احترام", d: "به خود، به استاد، به هم‌تیمی و به رقیب." },
  { k: "پیشرفت", d: "هر جلسه یک قدم کوچک به جلو، تا نتیجه بزرگ." },
  { k: "امنیت", d: "تمرین در محیطی سالم، استاندارد و حمایتی." },
];

export default function AboutPage() {
  return (
    <main className="flex-1">
      <PageHero
        kicker="درباره باشگاه سونامی"
        title="ما فقط تکواندو آموزش نمی‌دهیم"
        description="در سونامی، شخصیت، اعتمادبه‌نفس و قدرت بدنی کنار هم ساخته می‌شود."
      />

      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-20 right-0 w-[380px] h-[380px] rounded-full bg-[#1685e8]/10 blur-3xl" />
          <div className="absolute bottom-0 left-[6%] w-[280px] h-[280px] rounded-full bg-[#ff7900]/10 blur-3xl" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(115deg, transparent 0px, transparent 90px, rgba(54,169,255,0.03) 90px, rgba(54,169,255,0.03) 180px)",
            }}
          />
        </div>
        <div className="container-page relative grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="section-kicker">داستان سونامی</span>
            <h2 className="section-title mb-6">از یک تیم کوچک تا یک خانواده ورزشی</h2>
            <p className="text-[#c5d2e5] leading-9 mb-4">
              باشگاه تکواندو سونامی از سال ۱۳۹۲ با هدف آموزش اصولی و حرفه‌ای تکواندو فعالیت خود را آغاز کرده است.
            </p>
            <blockquote className="relative my-6 rounded-2xl border border-[#1c477d] bg-[#082044]/80 py-5 pl-5 pr-6 text-[#dce5f1] leading-8 before:absolute before:right-0 before:top-4 before:bottom-4 before:w-1 before:rounded-full before:bg-[#ff7900]">
              تکواندو فقط یک ورزش رزمی نیست؛ مسیری برای ساختن اعتمادبه‌نفس، انضباط و شخصیت قوی است.
            </blockquote>
            <p className="text-[#c5d2e5] leading-9 mb-4">
              در سونامی، هر ورزشکار با توجه به سن، سطح و هدفش برنامه اختصاصی دریافت می‌کند؛ از آمادگی جسمانی و یادگیری تکنیک‌های پایه تا حضور در مسابقات قهرمانی.
            </p>
            <p className="text-[#c5d2e5] leading-9">
              فضای باشگاه برای رشد همه طراحی شده: کودکان برای یادگیری نظم و هماهنگی، نوجوانان برای ساختن قدرت و اعتمادبه‌نفس، و بزرگسالان برای تناسب اندام و مهارت دفاع شخصی.
            </p>
            <p className="text-[#c5d2e5] leading-9 mt-4">
              برای آشنایی با <Link href="/coaches" className="font-bold text-[#7cc0ff] hover:underline">استاد نسترن احمدی و نحوه آموزش در سونامی</Link> می‌توانید به صفحه اختصاصی استاد مراجعه کنید.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[32px] border border-[#1c477d]/60 rotate-[-1.5deg]" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[28px] border border-[#1c477d] bg-gradient-to-br from-[#0a2a5c] via-[#082044] to-[#061a3d] p-7 md:p-8">
              <div className="absolute -top-16 -left-16 h-40 w-40 rounded-full bg-[#ff7900]/15 blur-3xl" aria-hidden="true" />
              <span className="absolute -bottom-8 -left-2 text-[120px] font-black leading-none select-none text-white/[0.04]" aria-hidden="true">ارزش</span>
              <div className="relative">
                <div className="flex items-center gap-3 mb-7">
                  <span className="w-10 h-10 rounded-xl border border-[#ff7900]/35 bg-[#ff7900]/15 text-[#ff9633] flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8L12 3Z" />
                    </svg>
                  </span>
                  <h3 className="font-extrabold text-[#ffffff] text-xl">ارزش‌های ما</h3>
                </div>
                <div className="relative space-y-6">
                  <span className="absolute right-[19.5px] top-2 bottom-2 w-px bg-gradient-to-b from-[#36a9ff]/50 via-[#1c477d] to-transparent" aria-hidden="true" />
                  {values.map((v, i) => (
                    <div key={v.k} className="relative flex gap-4">
                      <div className="relative z-10 w-10 h-10 rounded-full bg-[#0e2f66] border border-[#2a5fa8] text-[#36a9ff] flex items-center justify-center font-extrabold shrink-0">
                        {(i + 1).toLocaleString("fa-IR")}
                      </div>
                      <div>
                        <div className="font-bold text-[#ffffff] mb-1">{v.k}</div>
                        <div className="text-sm text-[#c5d2e5] leading-7">{v.d}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 md:py-24 bg-[#082044] border-y border-[#1c477d]">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-10 left-[10%] w-[320px] h-[320px] rounded-full bg-[#1685e8]/10 blur-3xl" />
          <div className="absolute bottom-0 right-[8%] w-[300px] h-[300px] rounded-full bg-[#ff7900]/10 blur-3xl" />
          <div
            className="absolute left-[5%] top-[16%] h-[110px] w-[150px] opacity-60"
            style={{
              backgroundImage: "radial-gradient(rgba(54,169,255,0.5) 1.5px, transparent 1.5px)",
              backgroundSize: "12px 12px",
              maskImage: "radial-gradient(circle at center, black, transparent 72%)",
              WebkitMaskImage: "radial-gradient(circle at center, black, transparent 72%)",
            }}
          />
        </div>
        <div className="container-page relative">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="section-kicker justify-center before:hidden after:content-[''] after:w-7 after:h-[3px] after:rounded-full after:bg-[#ff7900]">چرا سونامی؟</span>
            <h2 className="section-title">مزایای تمرین در سونامی</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="group relative overflow-hidden rounded-2xl border border-[#1c477d] bg-[#082d60] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2a5fa8] hover:shadow-[0_16px_40px_-14px_rgba(22,133,232,0.45)]"
              >
                <div
                  className="absolute -top-10 -right-10 h-24 w-24 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-30"
                  style={{ background: b.accent }}
                />
                <span
                  className="absolute bottom-0 right-0 left-0 h-[2px] origin-right scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  style={{ background: `linear-gradient(to left, transparent, ${b.accent}, transparent)` }}
                />
                <div className="relative">
                  <div
                    className="w-12 h-12 rounded-2xl border flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105"
                    style={{ background: `${b.accent}14`, borderColor: `${b.accent}35`, color: b.accent }}
                  >
                    {b.icon}
                  </div>
                  <h3 className="font-bold text-[#ffffff] mb-2">{b.title}</h3>
                  <p className="text-[#c5d2e5] text-sm leading-7">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 md:py-24">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[32px] border border-[#1c477d] bg-[#06152f] text-white min-h-[300px] flex items-end">
            <Image src="/sunamiBanner.webp" alt="باشگاه تکواندو سونامی" fill className="object-cover" sizes="(max-width: 1200px) 100vw, 1200px" />
            <div className="absolute inset-0 bg-gradient-to-l from-[#06152f]/35 via-[#06152f]/65 to-[#06152f]/90" />
            <div className="relative w-full p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-[#bfe0ff] px-4 py-1.5 rounded-full text-xs font-semibold mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#36a9ff] animate-pulse" />
                  شروع مسیر تکواندو
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold mb-3">برای شروع آماده‌اید؟</h2>
                <p className="text-[#c5d2e5] leading-8 max-w-xl">کلاس مناسب خود را ببینید و همین امروز ثبت‌نام کنید.</p>
              </div>
              <div className="flex gap-3 flex-wrap shrink-0">
                <Link href="/classes" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white border border-white/25 hover:bg-white/10 transition-colors backdrop-blur-sm">
                  مشاهده کلاس‌ها
                </Link>
                <Link href="/register" className="btn-primary !px-8">ثبت‌نام</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
