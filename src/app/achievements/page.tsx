"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { GroupPhoto } from "@/components/GroupPhoto";
import { PageHero } from "@/components/PageHero";
import { api } from "@/lib/api";

type MedalKind = "طلا" | "نقره" | "برنز";
type Medal = { kind: MedalKind; title: string };
type Player = {
  id: string;
  name: string;
  belt: string;
  beltColor: string;
  ageGroup: string;
  bio: string;
  medals: Medal[];
};

const medalColors: Record<MedalKind, { text: string; bg: string; stroke: string }> = {
  طلا: { text: "#a8740a", bg: "#fff7e6", stroke: "#e0a11c" },
  نقره: { text: "#5f7182", bg: "#f1f4f7", stroke: "#94a3b3" },
  برنز: { text: "#9b5a30", bg: "#fdf1e9", stroke: "#c47b4b" },
};

function MedalIcon({ kind }: { kind: MedalKind }) {
  const c = medalColors[kind] || medalColors["برنز"];
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" stroke={c.stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="15" r="6" />
      <path d="M9 9 7 3h4l1 3 1-3h4l-2 6" />
      <path d="m12 12.5.9 1.8 2 .3-1.45 1.4.34 2-1.79-.95-1.79.95.34-2L9.1 14.6l2-.3Z" fill={c.stroke} stroke="none" />
    </svg>
  );
}

export default function AchievementsPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api<Player[]>("/api/players")
      .then((data) => {
        if (active) setPlayers(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (active) toast.error(err?.message || "بارگذاری افتخارات با خطا مواجه شد.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const totalMedals = players.reduce((sum, p) => sum + (p.medals?.length || 0), 0);

  return (
    <main className="flex-1">
      <PageHero
        kicker="افتخارات سونامی"
        title="افتخاراتی که با پشتکار ساخته شدند"
        description="هر مدال، حاصل تمرین‌های مستمر، نظم و روحیه تیمی بچه‌های باشگاه تکواندو سونامی است. در اینجا با خانواده باشگاه و پرافتخارترین ورزشکارانمان آشنا شوید."
      />

      <section className="py-14 md:py-20 bg-[#f7f8fa]">
        <div className="container-page">
          <div className="card overflow-hidden">
            <GroupPhoto />
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { value: `${totalMedals}`, label: "مدال و مقام برتر" },
              { value: `${players.length}`, label: "ورزشکار پرافتخار" },
              { value: "۵", label: "رده و کمربند متفاوت" },
            ].map((stat) => (
              <div key={stat.label} className="card px-6 py-6 flex items-center gap-4">
                <span className="w-12 h-12 rounded-2xl bg-[#e6f7f5] text-[#1a9e8f] flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 8H5a2 2 0 0 1-2-2V5h4M17 8h2a2 2 0 0 0 2-2V5h-4" />
                  </svg>
                </span>
                <div>
                  <div className="text-2xl font-extrabold text-[#0c223a] leading-none">{stat.value}</div>
                  <div className="text-sm text-[#5f7182] font-semibold mt-2">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="section-kicker">چهره‌های درخشان</span>
              <h2 className="section-title">پرافتخارترین ورزشکاران باشگاه</h2>
              <p className="text-[#5f7182] leading-8 mt-3 max-w-2xl">
                معرفی تعدادی از ورزشکاران سونامی که با تلاش و پیروی از اصول تمرینی، نام باشگاه را در مسابقات مختلف پرآوازه کرده‌اند.
              </p>
            </div>
            <Link href="/classes" className="btn-secondary self-start md:self-auto shrink-0">
              آشنایی با کلاس‌ها
            </Link>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="card p-7 animate-pulse">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-[#e9eef3]" />
                    <div className="flex-1 space-y-2">
                      <div className="h-5 w-32 rounded bg-[#e9eef3]" />
                      <div className="h-4 w-40 rounded bg-[#f1f4f7]" />
                    </div>
                  </div>
                  <div className="space-y-2 mb-5">
                    <div className="h-3 rounded bg-[#f1f4f7]" />
                    <div className="h-3 w-5/6 rounded bg-[#f1f4f7]" />
                  </div>
                  <div className="space-y-2 pt-4 border-t border-[#eef2f6]">
                    <div className="h-8 rounded-xl bg-[#f1f4f7]" />
                    <div className="h-8 rounded-xl bg-[#f1f4f7]" />
                  </div>
                </div>
              ))}
            </div>
          ) : players.length === 0 ? (
            <div className="card p-10 text-center text-[#5f7182]">
              هنوز اطلاعاتی از ورزشکاران پرافتخار ثبت نشده است.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {players.map((player, index) => (
                <article key={player.id || player.name} className="card p-6 md:p-7 flex flex-col hover:shadow-[0_14px_36px_rgba(16,32,51,0.09)] hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="relative w-14 h-14 rounded-2xl bg-[#0c223a] text-white font-extrabold text-xl flex items-center justify-center shrink-0 overflow-hidden">
                      <span>{player.name.charAt(0)}</span>
                      <span className="absolute bottom-0 inset-x-0 h-1.5" style={{ backgroundColor: player.beltColor || "#17212b" }} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-extrabold text-[#0c223a]">{player.name}</h3>
                        <span className="text-[0.7rem] font-bold text-[#9aa8b6]">#{index + 1}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0c223a] bg-[#f3f6f9] border border-[#e6ecf2] px-2.5 py-1 rounded-full">
                          <span className="w-5 h-1.5 rounded-full" style={{ backgroundColor: player.beltColor || "#17212b" }} />
                          {player.belt}
                        </span>
                        {player.ageGroup && <span className="text-xs font-semibold text-[#1a9e8f]">{player.ageGroup}</span>}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-[#5f7182] leading-7 mb-5">{player.bio}</p>

                  <div className="mt-auto pt-5 border-t border-[#eef2f6]">
                    <div className="text-xs font-extrabold text-[#0c223a] mb-3">افتخارات و مدال‌ها</div>
                    <ul className="space-y-2.5">
                      {(player.medals || []).map((medal, i) => {
                        const c = medalColors[medal.kind] || medalColors["برنز"];
                        return (
                          <li key={`${medal.title}-${i}`} className="flex items-start gap-2.5 rounded-xl px-3 py-2" style={{ backgroundColor: c.bg }}>
                            <MedalIcon kind={medal.kind} />
                            <span className="text-[0.83rem] leading-6 text-[#40566a] font-semibold">
                              <span className="font-extrabold ml-1" style={{ color: c.text }}>مدال {medal.kind}:</span>
                              {medal.title}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-10 card bg-gradient-to-l from-[#0c223a] to-[#164962] text-white border-0 p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl md:text-2xl font-extrabold mb-2">می‌خواهی تو هم جزو افتخارات سونامی باشی؟</h3>
              <p className="text-[#c5d6e3] leading-7 text-sm md:text-base">
                کلاس‌های ما برای رده‌های سنی مختلف باز است؛ کافی است نخستین گام را برداری و به خانواده باشگاه بپیوندی.
              </p>
            </div>
            <Link href="/register" className="btn-primary shrink-0">ثبت‌نام در باشگاه</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
