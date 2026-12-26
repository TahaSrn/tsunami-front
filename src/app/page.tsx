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
      <section className="relative overflow-hidden bg-[#0c223a] text-white">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#1a9e8f]/20 blur-3xl" />
          <div className="absolute top-1/2 -right-20 w-[360px] h-[360px] rounded-full bg-[#e85d4a]/15 blur-3xl" />
          <svg className="absolute bottom-0 left-0 w-full text-[#f7f8fa]" viewBox="0 0 1440 90" preserveAspectRatio="none" fill="currentColor">
            <path d="M0,64 C120,90 240,90 360,74 C480,58 600,10 720,16 C840,22 960,74 1080,80 C1200,86 1320,58 1440,42 L1440,90 L0,90 Z" />
          </svg>
          <div className="absolute left-[6%] top-[18%] text-white/[0.04] font-extrabold text-[180px] leading-none select-none hidden xl:block">سونامی</div>
        </div>

        <div className="container-page relative py-8 md:py-12 lg:py-14 grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          <div className="fade-up">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-[#9fe3da] px-4 py-2 rounded-full text-sm font-semibold mb-5">
              <span className="w-2 h-2 rounded-full bg-[#1fb6a6] animate-pulse" />
              ثبت‌نام فصل جدید شروع شد
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.25] tracking-tight mb-5">
              قوی‌تر از
              <span className="block text-[#6dd3c7] mt-1">هر موجی برمی‌خیزی</span>
            </h1>
            <p className="text-[#c5d6e3] text-lg leading-9 max-w-xl mb-8">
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
            <div className="mt-8 flex items-center gap-4 text-sm text-[#a9c0d1]">
              <div className="flex -space-x-2 space-x-reverse">
                {["#1a9e8f", "#e85d4a", "#f2a93b", "#6b8afd"].map((c, i) => (
                  <span key={i} className="w-9 h-9 rounded-full border-2 border-[#0c223a] flex items-center justify-center text-white text-xs font-bold" style={{ background: c }}>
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
              <div className="absolute -top-5 -left-5 w-28 h-28 rounded-3xl bg-[#1a9e8f]/20 blur-sm" aria-hidden="true" />
              <div className="absolute -bottom-5 -right-3 w-32 h-32 rounded-full bg-[#e85d4a]/20 blur-sm" aria-hidden="true" />

              <div className="relative rounded-[28px] overflow-hidden border border-white/15 shadow-2xl shadow-black/30 bg-[#163a5c]">
                <div className="relative aspect-[4/5] sm:aspect-[5/5] md:aspect-[4/4.6]">
                  <Image
                    src="/hero.jpg"
                    alt="تمرین تکواندو در باشگاه سونامی"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 540px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c223a]/85 via-[#0c223a]/10 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0c223a]/25 to-transparent" />

                  <div className="absolute top-5 right-5 bg-white/12 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-2xl">
                    <div className="text-xs text-[#bfe9e3] mb-0.5">باشگاه تخصصی</div>
                    <div className="font-extrabold text-sm">تکواندو سونامی</div>
                  </div>

                  <div className="absolute bottom-0 right-0 left-0 p-6 md:p-7">
                    <p className="text-white/85 text-sm mb-4 leading-7 max-w-[320px]">
                      تمرین منظم و حرفه‌ای در یک فضای استاندارد و پویا.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["انضباط", "قدرت", "پیشرفت"].map((t) => (
                        <span key={t} className="inline-flex items-center px-4 py-2 rounded-full bg-white/12 backdrop-blur border border-white/15 text-white text-sm font-bold">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-2 md:-left-6 bg-white text-[#102033] rounded-2xl shadow-xl shadow-black/10 p-4 border border-[#e8edf2] flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#e6f7f5] text-[#1a9e8f] flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 8.8l6.5-.9L12 2z"/></svg>
                </div>
                <div>
                  <div className="font-extrabold text-sm">۱۰ سال سابقه</div>
                  <div className="text-xs text-[#6a7c8d] mt-0.5">آموزش حرفه‌ای</div>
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
            <p className="text-[#5a6d7f] leading-9 text-[1.02rem] mb-6">
              باشگاه تکواندو سونامی با هدف آموزش اصولی و پرورش ورزشکاران متعهد فعالیت می‌کند. ما به رشد فنی و اخلاقی ورزشکاران کنار هم اهمیت می‌دهیم.
            </p>
            <ul className="space-y-3 mb-8">
              {["برنامه تمرینی برای همه گروه‌های سنی", "محیطی امن، منظم و با حال و هوا", "پایش پیشرفت و آماده‌سازی مسابقات"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[#344a5e]">
                  <span className="w-6 h-6 rounded-full bg-[#e6f7f5] text-[#1a9e8f] flex items-center justify-center shrink-0">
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
              { t: "مربی‌گری حرفه‌ای", d: "تیم مربیان باتجربه و باانگیزه", c: "#1a9e8f" },
              { t: "تمرینات ساختارمند", d: "برنامه و مسیر رشد برای هر ورزشکار", c: "#e85d4a" },
              { t: "محیطی پویا", d: "انرژی مثبت، نظم و انگیزه گروهی", c: "#3b6fd4" },
              { t: "مسابقات آماده‌سازی", d: "آمادگی فنی و ذهنی برای رقابت‌ها", c: "#f2a93b" },
            ].map((x) => (
              <div key={x.t} className="card p-5">
                <div className="w-10 h-10 rounded-xl mb-4" style={{ background: `${x.c}18` }}>
                  <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ color: x.c }}>
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="8"/><path d="m8 12 3 3 5-6"/></svg>
                  </span>
                </div>
                <h3 className="font-bold text-[#102033] mb-1.5">{x.t}</h3>
                <p className="text-sm text-[#6a7c8d] leading-7">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLASSES PREVIEW */}
      <section className="py-20 bg-white border-y border-[#e8edf2]">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="section-kicker">کلاس‌ها</span>
              <h2 className="section-title">کلاس مناسب خود را پیدا کنید</h2>
              <p className="text-[#5a6d7f] mt-4 max-w-2xl leading-8">از کودک تا بزرگسال، مسیر ورزشی خودت را شروع کن.</p>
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
                      <h3 className="font-extrabold text-[#102033] text-[1.15rem] mb-1">{c.title}</h3>
                      <p className="text-sm text-[#6a7c8d]">{c.ageRange}</p>
                    </div>
                    <span className="shrink-0 px-3 py-1 rounded-full text-xs font-bold" style={{ background: `${c.color}18`, color: c.color }}>{c.level}</span>
                  </div>
                  <p className="text-[#5f7182] text-sm leading-7 mb-5 flex-1">{c.description}</p>
                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#edf1f5] text-sm">
                    <span className="text-[#6a7c8d]">{c.days}</span>
                    <span className="font-extrabold text-[#0c223a]">{c.price.toLocaleString("fa-IR")} <span className="text-xs font-semibold text-[#6a7c8d]">تومان {c.feeType === "session" ? "/ جلسه" : "/ ماه"}</span></span>
                  </div>
                </div>
              </Link>
            ))}
            {classes.length === 0 && (
              <div className="md:col-span-2 xl:col-span-3 card p-8 text-center text-[#6a7c8d]">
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
                <div className="w-14 h-14 rounded-2xl bg-[#e6f7f5] text-[#1a9e8f] flex items-center justify-center text-xl font-extrabold mb-5">
                  {item.step}
                </div>
                <h3 className="font-bold text-[#102033] text-lg mb-3">{item.title}</h3>
                <p className="text-[#6a7c8d] leading-7 text-[0.93rem]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0c223a] text-white px-8 py-12 md:px-14 md:py-16 min-h-[280px] flex items-end">
            <Image src="/sunamiBanner.png" alt="باشگاه تکواندو سونامی" fill className="object-cover" sizes="(max-width: 1200px) 100vw, 1200px" />
            <div className="absolute inset-0 bg-gradient-to-l from-[#0c223a]/35 via-[#0c223a]/60 to-[#0c223a]/85" />
            <div className="relative w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold mb-3">همین امروز مسیر خود را شروع کن</h2>
                <p className="text-[#d7e6ef] text-lg max-w-xl leading-8">برای شروع تمرینات یا دریافت اطلاعات بیشتر همین حالا اقدام کن.</p>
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