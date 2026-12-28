import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "درباره ما | باشگاه تکواندو سونامی",
  description: "آشنایی با باشگاه تکواندو سونامی، اهداف، ارزش‌ها و امکانات.",
};

const benefits = [
  { title: "استاد حرفه‌ای", text: "تمرین زیر نظر استاد دارای مدرک فدراسیون و سابقه قهرمانی." },
  { title: "کلاس برای همه سنین", text: "از کودکان تا بزرگسالان، برنامه اختصاصی برای هر گروه سنی." },
  { title: "پیشرفت تضمینی", text: "برنامه‌ریزی منظم، ارزیابی دوره‌ای و مسیر روشن تا کمربند بعدی." },
  { title: "محیطی امن و منظم", text: "فضای استاندارد، رعایت اصول ایمنی و توجه به رشد اخلاقی ورزشکار." },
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

      <section className="py-16 md:py-20">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="section-kicker">داستان سونامی</span>
            <h2 className="section-title mb-6">از یک تیم کوچک تا یک خانواده ورزشی</h2>
            <p className="text-[#c5d2e5] leading-9 mb-4">
              باشگاه تکواندو سونامی از سال ۱۳۹۲ با هدف آموزش اصولی و حرفه‌ای تکواندو فعالیت خود را آغاز کرده است. ما باور داریم تکواندو فقط یک ورزش رزمی نیست؛ مسیری برای ساختن اعتمادبه‌نفس، انضباط و شخصیت قوی است.
            </p>
            <p className="text-[#c5d2e5] leading-9 mb-4">
              در سونامی، هر ورزشکار با توجه به سن، سطح و هدفش برنامه اختصاصی دریافت می‌کند؛ از آمادگی جسمانی و یادگیری تکنیک‌های پایه تا حضور در مسابقات قهرمانی.
            </p>
            <p className="text-[#c5d2e5] leading-9">
              فضای باشگاه برای رشد همه طراحی شده: کودکان برای یادگیری نظم و هماهنگی، نوجوانان برای ساختن قدرت و اعتمادبه‌نفس، و بزرگسالان برای تناسب اندام و مهارت دفاع شخصی.
            </p>
          </div>

          <div className="card p-8 bg-[#082d60]">
            <h3 className="font-extrabold text-[#ffffff] text-xl mb-6">ارزش‌های ما</h3>
            <div className="space-y-5">
              {values.map((v, i) => (
                <div key={v.k} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0e2f66] text-[#36a9ff] flex items-center justify-center font-extrabold shrink-0">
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
      </section>

      <section className="py-16 bg-[#082044] border-y border-[#1c477d]">
        <div className="container-page">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-kicker justify-center before:hidden after:content-[''] after:w-7 after:h-[3px] after:rounded-full after:bg-[#ff7900]">چرا سونامی؟</span>
            <h2 className="section-title">مزایای تمرین در سونامی</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="card p-6">
                <div className="w-12 h-12 rounded-2xl bg-[#0e2f66] text-[#36a9ff] flex items-center justify-center mb-4">
                  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m5 12 4 4 10-10"/></svg>
                </div>
                <h3 className="font-bold text-[#ffffff] mb-2">{b.title}</h3>
                <p className="text-[#c5d2e5] text-sm leading-7">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page">
          <div className="rounded-[28px] bg-[#06152f] text-white p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold mb-2">برای شروع آماده‌اید؟</h2>
              <p className="text-[#c5d2e5] leading-8">کلاس مناسب خود را ببینید و همین امروز ثبت‌نام کنید.</p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link href="/classes" className="btn-primary !px-7">مشاهده کلاس‌ها</Link>
              <Link href="/register" className="inline-flex items-center px-6 py-3.5 rounded-xl font-bold border border-white/25 hover:bg-white/10 transition-colors">ثبت‌نام</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
