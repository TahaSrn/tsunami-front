"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { ClassItem } from "@/lib/data";

export default function Home() {
  const [classes, setClasses] = useState<ClassItem[]>([]);

  useEffect(() => {
    api<ClassItem[]>("/api/classes").then((d) => setClasses(d.slice(0, 3))).catch(() => {});
  }, []);

  return (
    <main className="flex flex-col">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#06152f] text-white">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(115deg, transparent 0px, transparent 70px, rgba(54,169,255,0.05) 70px, rgba(54,169,255,0.05) 150px, transparent 150px, transparent 210px, rgba(22,133,232,0.07) 210px, rgba(22,133,232,0.07) 320px)",
            }}
          />
          <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#1685e8]/25 blur-3xl" />
          <div className="absolute top-1/2 -right-20 w-[360px] h-[360px] rounded-full bg-[#ff7900]/15 blur-3xl" />
          <div className="absolute -top-6 -left-24 w-[320px] -rotate-[28deg] flex flex-col gap-2">
            <div className="h-[6px] w-[300px] rounded-full bg-[#36a9ff]/60" />
            <div className="h-[12px] w-[270px] rounded-full bg-[#ff9633]/90" />
            <div className="h-[36px] w-[330px] bg-gradient-to-l from-[#ff7900] to-[#ff9633]" />
          </div>
          <div
            className="absolute left-0 top-[38%] h-[140px] w-[180px] opacity-70"
            style={{
              backgroundImage: "radial-gradient(rgba(54,169,255,0.6) 1.5px, transparent 1.5px)",
              backgroundSize: "14px 14px",
              maskImage: "linear-gradient(to right, transparent, black 35%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 35%, transparent)",
            }}
          />
          <div
            className="absolute left-[2%] bottom-[16%] h-[120px] w-[140px] opacity-60"
            style={{
              backgroundImage: "radial-gradient(rgba(54,169,255,0.5) 1.5px, transparent 1.5px)",
              backgroundSize: "12px 12px",
              maskImage: "radial-gradient(circle at center, black, transparent 72%)",
              WebkitMaskImage: "radial-gradient(circle at center, black, transparent 72%)",
            }}
          />
          <div className="absolute left-[6%] top-[18%] text-white/[0.04] font-extrabold text-[180px] leading-none select-none hidden xl:block">سونامی</div>
          <svg className="absolute bottom-0 left-0 w-full h-[120px] md:h-[140px]" viewBox="0 0 1440 140" preserveAspectRatio="none">
            <defs>
              <linearGradient id="heroWaveFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1685e8" />
                <stop offset="45%" stopColor="#0d3f8f" />
                <stop offset="100%" stopColor="#082044" />
              </linearGradient>
              <linearGradient id="heroWaveOrangeFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff9633" />
                <stop offset="55%" stopColor="#ff7900" />
                <stop offset="100%" stopColor="#e96800" />
              </linearGradient>
              <linearGradient id="heroWaveCornerFill" gradientUnits="userSpaceOnUse" x1="0" y1="26" x2="0" y2="140">
                <stop offset="0%" stopColor="#1685e8" />
                <stop offset="45%" stopColor="#0d3f8f" />
                <stop offset="100%" stopColor="#082044" />
              </linearGradient>
            </defs>
            <path d="M0,96 C200,78 380,66 560,84 C740,102 880,120 1060,114 C1220,109 1340,88 1440,78 L1440,140 L0,140 Z" fill="#0b3a78" opacity="0.5" />
            <path d="M0,68 C200,34 380,26 560,52 C720,75 830,96 980,92 C1140,86 1270,52 1440,26 L1440,140 L0,140 Z" fill="url(#heroWaveFill)" />
            <path d="M0,68 C200,34 380,26 560,52 C720,75 830,96 980,92 C1140,86 1270,52 1440,26" fill="none" stroke="#36a9ff" strokeOpacity="0.3" strokeWidth="1.5" />
            <path d="M420,48.5 C430.0,48.7 460.0,49.1 480,49.5 C500.0,49.9 520.0,49.4 540,50.8 C560.0,52.2 580.0,55.1 600,57.8 C620.0,60.4 640.0,63.8 660,66.7 C680.0,69.6 700.0,72.6 720,75.3 C740.0,78.0 760.0,80.6 780,82.8 C800.0,85.0 820.0,87.0 840,88.5 C860.0,90.0 880.0,91.1 900,91.8 C920.0,92.5 940.0,92.7 960,92.4 C980.0,92.1 1000.0,91.5 1020,90.2 C1040.0,88.9 1060.0,87.1 1080,84.6 C1100.0,82.1 1120.0,78.9 1140,75.3 C1160.0,71.7 1180.0,67.3 1200,62.9 C1220.0,58.5 1240.0,53.4 1260,48.6 C1280.0,43.8 1300.0,38.6 1320,34.1 C1340.0,29.6 1360.0,25.0 1380,21.3 C1400.0,17.6 1430.0,13.6 1440,12 L1440,140 C1430.0,138.6 1400.0,135.6 1380,131.3 C1360.0,127.0 1340.0,119.5 1320,114.3 C1300.0,109.1 1280.0,103.5 1260,100.2 C1240.0,96.9 1220.0,95.1 1200,94.3 C1180.0,93.5 1160.0,94.6 1140,95.6 C1120.0,96.6 1100.0,98.8 1080,100.3 C1060.0,101.8 1040.0,103.4 1020,104.4 C1000.0,105.4 980.0,106.2 960,106.4 C940.0,106.6 920.0,106.5 900,105.8 C880.0,105.1 860.0,104.0 840,102.5 C820.0,101.0 800.0,99.0 780,96.8 C760.0,94.6 740.0,92.0 720,89.3 C700.0,86.6 680.0,83.6 660,80.7 C640.0,77.8 620.0,74.9 600,71.8 C580.0,68.7 560.0,65.2 540,62.2 C520.0,59.2 500.0,56.0 480,53.7 C460.0,51.4 430.0,49.4 420,48.5 Z" fill="url(#heroWaveOrangeFill)" />
            <path d="M1000,140 C1010,138 1036.7,133.3 1060,128 C1083.3,122.7 1111.7,114.2 1140,108 C1168.3,101.8 1201.7,95.7 1230,91 C1258.3,86.3 1287.5,83.5 1310,80 C1332.5,76.5 1349.2,74 1365,70 C1380.8,66 1392.5,60.2 1405,56 C1417.5,51.8 1434.2,46.8 1440,45 L1440,140 Z" fill="url(#heroWaveCornerFill)" />
            <path d="M1000,140 C1010,138 1036.7,133.3 1060,128 C1083.3,122.7 1111.7,114.2 1140,108 C1168.3,101.8 1201.7,95.7 1230,91 C1258.3,86.3 1287.5,83.5 1310,80 C1332.5,76.5 1349.2,74 1365,70 C1380.8,66 1392.5,60.2 1405,56 C1417.5,51.8 1434.2,46.8 1440,45" fill="none" stroke="#36a9ff" strokeOpacity="0.3" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="container-page relative py-8 md:py-12 lg:py-14 grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          <div className="fade-up">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-[#bfe0ff] px-4 py-2 rounded-full text-sm font-semibold mb-5">
              <span className="w-2 h-2 rounded-full bg-[#36a9ff] animate-pulse" />
              ثبت‌نام فصل جدید شروع شد
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.25] tracking-tight mb-5">
              قوی‌تر از
              <span className="block text-[#ff7900] mt-1">هر موجی برمی‌خیزی</span>
            </h1>
            <p className="text-[#c5d2e5] text-lg leading-9 max-w-xl mb-8">
              در باشگاه تکواندو سونامی کنار مربیان باتجربه و حرفه‌ای تمرین کن. از همین امروز شروع کن.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/register" className="btn-primary !px-8 !py-4 text-base">
                شروع کنید
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rotate-180"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
              <Link href="/classes" className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-bold text-white/90 hover:text-white border border-white/25 hover:bg-white/10 transition-colors">
                مشاهده کلاس‌ها
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-[#c5d2e5]">
              <div className="flex -space-x-2 space-x-reverse">
                {["#1685e8", "#ff7900", "#36a9ff", "#ff9633"].map((c, i) => (
                  <span key={i} className="w-9 h-9 rounded-full border-2 border-[#06152f] flex items-center justify-center text-white text-xs font-bold" style={{ background: c }}>
                    {["س", "ن", "م", "ت"][i]}
                  </span>
                ))}
              </div>
              <p>به جمع ورزشکاران سونامی بپیوندید</p>
            </div>
          </div>

          <div className="relative fade-up lg:pt-2" style={{ animationDelay: "0.15s" }}>
            <div className="relative mx-auto max-w-[540px]">
              <div className="absolute -inset-3 md:-inset-4 rounded-[34px] border border-white/15 rotate-[-2deg]" />
              <div className="absolute -top-5 -left-5 w-28 h-28 rounded-3xl bg-[#1685e8]/25 blur-sm" aria-hidden="true" />
              <div className="absolute -bottom-5 -right-3 w-32 h-32 rounded-full bg-[#ff7900]/20 blur-sm" aria-hidden="true" />

              <div className="relative rounded-[28px] overflow-hidden border border-white/15 shadow-2xl shadow-black/30 bg-[#071a36]">
                <div className="relative aspect-[4/4.5]">
                  <Image
                    src="/tsunami-hero.png"
                    alt="تمرین تکواندو در باشگاه سونامی"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 540px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="py-20">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="section-kicker">درباره باشگاه سونامی</span>
            <h2 className="section-title mb-6">جایی که هر ضربه یک قدم به جلو نزدیک‌ترت می‌کند</h2>
            <p className="text-[#c5d2e5] leading-9 text-[1.02rem] mb-6">
              باشگاه تکواندو سونامی با هدف آموزش اصولی و پرورش ورزشکاران متعهد فعالیت می‌کند. ما به رشد فنی و اخلاقی ورزشکاران کنار هم اهمیت می‌دهیم.
            </p>
            <ul className="space-y-3 mb-8">
              {["برنامه تمرینی برای همه گروه‌های سنی", "محیطی امن، منظم و با حال و هوا", "پایش پیشرفت و آماده‌سازی مسابقات"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[#dce5f1]">
                  <span className="w-6 h-6 rounded-full bg-[#0e2f66] text-[#36a9ff] flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 12 4 4 10-10"/></svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-secondary">بیشتر درباره ما</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { t: "مربی‌گری حرفه‌ای", d: "تیم مربیان باتجربه و باانگیزه", c: "#36a9ff" },
              { t: "تمرینات ساختارمند", d: "برنامه و مسیر رشد برای هر ورزشکار", c: "#ff7900" },
              { t: "محیطی پویا", d: "انرژی مثبت، نظم و انگیزه گروهی", c: "#1685e8" },
              { t: "مسابقات آماده‌سازی", d: "آمادگی فنی و ذهنی برای رقابت‌ها", c: "#ff9633" },
            ].map((x) => (
              <div key={x.t} className="card p-5">
                <div className="w-10 h-10 rounded-xl mb-4" style={{ background: `${x.c}18` }}>
                  <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ color: x.c }}>
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="8"/><path d="m8 12 3 3 5-6"/></svg>
                  </span>
                </div>
                <h3 className="font-bold text-[#ffffff] mb-1.5">{x.t}</h3>
                <p className="text-sm text-[#c5d2e5] leading-7">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLASSES PREVIEW */}
      <section className="py-20 bg-[#082044] border-y border-[#1c477d]">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="section-kicker">کلاس‌ها</span>
              <h2 className="section-title">کلاس مناسب خود را پیدا کنید</h2>
              <p className="text-[#c5d2e5] mt-4 max-w-2xl leading-8">از کودک تا بزرگسال، مسیر ورزشی خودت را شروع کن.</p>
            </div>
            <Link href="/classes" className="btn-secondary shrink-0">مشاهده همه کلاس‌ها</Link>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {classes.map((c) => (
              <Link key={c.id} href="/classes" className="group card p-6 flex flex-col relative overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:shadow-lg">
                <div className="absolute inset-0 origin-bottom-right scale-x-0 scale-y-0 group-hover:scale-x-100 group-hover:scale-y-100 transition-transform duration-500 ease-out" style={{ backgroundColor: `${c.color}18` }} />
                <div className="absolute top-0 right-0 left-0 h-1.5 z-10" style={{ background: c.color }} />
                <div className="relative z-10 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-4 mb-4 pt-2">
                    <div>
                      <h3 className="font-extrabold text-[#ffffff] text-[1.15rem] mb-1">{c.title}</h3>
                      <p className="text-sm text-[#c5d2e5]">{c.ageRange}</p>
                    </div>
                    <span className="shrink-0 px-3 py-1 rounded-full text-xs font-bold" style={{ background: `${c.color}18`, color: c.color }}>{c.level}</span>
                  </div>
                  <p className="text-[#c5d2e5] text-sm leading-7 mb-5 flex-1">{c.description}</p>
                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#153c75] text-sm">
                    <span className="text-[#c5d2e5]">{c.days}</span>
                    <span className="font-extrabold text-[#ffffff]">{c.price.toLocaleString("fa-IR")} <span className="text-xs font-semibold text-[#c5d2e5]">تومان {c.feeType === "session" ? "/ جلسه" : "/ ماه"}</span></span>
                  </div>
                </div>
              </Link>
            ))}
            {classes.length === 0 && (
              <div className="md:col-span-2 xl:col-span-3 card p-8 text-center text-[#c5d2e5]">
                در حال بارگذاری کلاس‌ها...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20">
        <div className="container-page">
          <div className="max-w-2xl mb-12">
            <span className="section-kicker">مسیر عضویت</span>
            <h2 className="section-title">فقط در ۳ قدم عضو باشگاه شوید</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { step: "۱", title: "حساب کاربری بسازید", text: "ثبت‌نام کنید و اطلاعات و عکس پروفایل خود را تکمیل کنید." },
              { step: "۲", title: "کلاس را انتخاب کنید", text: "کلاس مناسب خود را مشاهده کنید و ثبت‌نام‌تان را انجام دهید." },
              { step: "۳", title: "آماده شروع تمرین", text: "در کلاس‌های باشگاه شرکت کنید و مسیر پیشرفت خود را ادامه دهید." },
            ].map((item) => (
              <div key={item.step} className="card p-8">
                <div className="w-14 h-14 rounded-2xl bg-[#0e2f66] text-[#36a9ff] flex items-center justify-center text-xl font-extrabold mb-5">
                  {item.step}
                </div>
                <h3 className="font-bold text-[#ffffff] text-lg mb-3">{item.title}</h3>
                <p className="text-[#c5d2e5] leading-7 text-[0.93rem]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[28px] bg-[#06152f] text-white px-8 py-12 md:px-14 md:py-16 min-h-[230px] md:min-h-[280px] flex items-end">
            <Image src="/sunamiBanner.png" alt="باشگاه تکواندو سونامی" fill className="object-cover object-center sm:object-[70%_center]" sizes="(max-width: 1200px) 100vw, 1200px" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06152f]/85 via-[#06152f]/45 to-[#06152f]/20 md:bg-gradient-to-l md:from-[#06152f]/35 md:via-[#06152f]/60 md:to-[#06152f]/85" />
            <div className="relative w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold mb-3">همین امروز مسیر خود را شروع کن</h2>
                <p className="text-[#c5d2e5] text-lg max-w-xl leading-8">برای شروع تمرینات یا دریافت اطلاعات بیشتر همین حالا اقدام کن.</p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link href="/register" className="btn-primary !px-8">ثبت‌نام آنلاین</Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white border border-white/25 hover:bg-white/10 transition-colors backdrop-blur-sm">
                  تماس با باشگاه
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}