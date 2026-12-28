"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { GroupPhoto } from "@/components/GroupPhoto";
import { PageHero } from "@/components/PageHero";
import { api, apiUrl } from "@/lib/api";

type MedalKind = "طلا" | "نقره" | "برنز";
type Medal = { kind: MedalKind; title: string; count?: number };
type Player = {
  id: string;
  name: string;
  belt: string;
  beltColor?: string;
  ageGroup: string;
  photo?: string;
  medals: Medal[];
};
type ClubAchievement = {
  id: string;
  title: string;
  year?: string;
  photo?: string;
};

const medalColors: Record<MedalKind, { text: string; bg: string; stroke: string }> = {
  طلا: { text: "#ffd166", bg: "#33290f", stroke: "#f0b429" },
  نقره: { text: "#c5d2e5", bg: "#0b3a78", stroke: "#8ea6c8" },
  برنز: { text: "#e8a274", bg: "#3a2519", stroke: "#d98f5f" },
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
  const [clubAchievements, setClubAchievements] = useState<ClubAchievement[]>([]);
  const [clubLoading, setClubLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api<ClubAchievement[]>("/api/club-achievements")
      .then((data) => {
        if (active) setClubAchievements(Array.isArray(data) ? data : []);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setClubLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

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

  return (
    <main className="flex-1">
      <PageHero
        kicker="افتخارات سونامی"
        title="افتخاراتی که با پشتکار ساخته شدند"
        description="هر مدال، حاصل تمرین‌های مستمر، نظم و روحیه تیمی بچه‌های باشگاه تکواندو سونامی است. در اینجا با خانواده باشگاه و پرافتخارترین ورزشکارانمان آشنا شوید."
      />

      <section className="relative overflow-hidden -mt-6 pt-2 pb-14 md:-mt-10 md:pt-3 md:pb-20 border-b border-[#1c477d]">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-24 -right-24 w-[360px] h-[360px] rounded-full bg-[#1685e8]/10 blur-3xl" />
          <div className="absolute bottom-0 -left-20 w-[300px] h-[300px] rounded-full bg-[#ff7900]/10 blur-3xl" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(115deg, transparent 0px, transparent 90px, rgba(54,169,255,0.03) 90px, rgba(54,169,255,0.03) 180px)",
            }}
          />
        </div>
        <div className="container-page relative">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[30px] border border-[#1c477d]/60 rotate-[1.2deg]" aria-hidden="true" />
            <div className="card overflow-hidden relative">
              <GroupPhoto />
            </div>
          </div>

        </div>
      </section>

      <section className="relative overflow-hidden py-16 md:py-20 border-b border-[#1c477d]">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-16 left-[12%] w-[320px] h-[320px] rounded-full bg-[#ff7900]/10 blur-3xl" />
          <div className="absolute bottom-0 right-[10%] w-[320px] h-[320px] rounded-full bg-[#1685e8]/10 blur-3xl" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(115deg, transparent 0px, transparent 90px, rgba(54,169,255,0.03) 90px, rgba(54,169,255,0.03) 180px)",
            }}
          />
        </div>
        <div className="container-page relative">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-kicker justify-center before:hidden after:content-[''] after:w-7 after:h-[3px] after:rounded-full after:bg-[#ff7900]">افتخارات گروهی</span>
            <h2 className="section-title">افتخاراتی که با هم کسب کردیم</h2>
            <p className="text-[#c5d2e5] leading-8 mt-3">قهرمانی‌ها و دستاوردهای تیمی بچه‌های باشگاه سونامی در مسابقات مختلف.</p>
          </div>

          {clubLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-[24px] border border-[#1c477d] bg-[#082d60] overflow-hidden animate-pulse">
                  <div className="aspect-[16/10] bg-[#0b3a78]" />
                  <div className="p-5">
                    <div className="h-5 w-2/3 rounded bg-[#0b3a78]" />
                  </div>
                </div>
              ))}
            </div>
          ) : clubAchievements.length === 0 ? (
            <div className="card p-10 text-center text-[#c5d2e5]">
              هنوز افتخار گروهی ثبت نشده است.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {clubAchievements.map((item) => (
                <article
                  key={item.id || item.title}
                  className="group relative overflow-hidden rounded-[24px] border border-[#1c477d] bg-gradient-to-br from-[#0a2a5c] via-[#082044] to-[#061a3d] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2a5fa8] hover:shadow-[0_18px_50px_-14px_rgba(22,133,232,0.45)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {item.photo ? (
                      <img
                        src={apiUrl(item.photo)}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1255b5] via-[#0b2d60] to-[#061a2f]">
                        <div
                          className="absolute inset-0"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(115deg, transparent 0px, transparent 26px, rgba(54,169,255,0.08) 26px, rgba(54,169,255,0.08) 52px)",
                          }}
                        />
                        <svg viewBox="0 0 24 24" className="relative w-16 h-16 text-[#36a9ff]/40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 8H5a2 2 0 0 1-2-2V5h4M17 8h2a2 2 0 0 0 2-2V5h-4" />
                        </svg>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061a3d] via-[#061a3d]/15 to-transparent" />
                    {item.year ? (
                      <span className="absolute top-2 left-3 inline-flex items-center justify-center rounded-xl bg-[#06152f]/70 border border-white/10 backdrop-blur-sm px-3 py-1.5 text-xs font-extrabold text-[#ff9633]">
                        {item.year}
                      </span>
                    ) : (
                      <span className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#06152f]/70 border border-white/10 backdrop-blur-sm text-[#ff9633]">
                        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 8H5a2 2 0 0 1-2-2V5h4M17 8h2a2 2 0 0 0 2-2V5h-4" />
                        </svg>
                      </span>
                    )}
                    <h3 className="absolute bottom-0 right-0 left-0 p-5 text-base md:text-lg font-extrabold text-[#ffffff] leading-7">{item.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden py-16 md:py-20 bg-[#082044] border-b border-[#1c477d]">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-16 left-[8%] w-[320px] h-[320px] rounded-full bg-[#1685e8]/10 blur-3xl" />
          <div className="absolute bottom-10 right-[6%] w-[300px] h-[300px] rounded-full bg-[#ff7900]/10 blur-3xl" />
          <div
            className="absolute right-[5%] top-[10%] h-[110px] w-[150px] opacity-60"
            style={{
              backgroundImage: "radial-gradient(rgba(54,169,255,0.5) 1.5px, transparent 1.5px)",
              backgroundSize: "12px 12px",
              maskImage: "radial-gradient(circle at center, black, transparent 72%)",
              WebkitMaskImage: "radial-gradient(circle at center, black, transparent 72%)",
            }}
          />
        </div>
        <div className="container-page relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="section-kicker">چهره‌های درخشان</span>
              <h2 className="section-title">پرافتخارترین ورزشکاران باشگاه</h2>
              <p className="text-[#c5d2e5] leading-8 mt-3 max-w-2xl">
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
                <div key={i} className="rounded-[24px] border border-[#1c477d] bg-[#082d60] p-7 animate-pulse flex flex-col items-center">
                  <div className="w-28 h-28 rounded-2xl bg-[#0b3a78] mb-4" />
                  <div className="h-5 w-32 rounded bg-[#0b3a78] mb-5" />
                  <div className="w-full space-y-2 mb-5">
                    <div className="h-10 rounded-xl bg-[#0b3a78]" />
                    <div className="h-10 rounded-xl bg-[#0b3a78]" />
                  </div>
                  <div className="w-full space-y-2 pt-4 border-t border-[#153c75]">
                    <div className="h-8 rounded-xl bg-[#0b3a78]" />
                    <div className="h-8 rounded-xl bg-[#0b3a78]" />
                  </div>
                </div>
              ))}
            </div>
          ) : players.length === 0 ? (
            <div className="card p-10 text-center text-[#c5d2e5]">
              هنوز اطلاعاتی از ورزشکاران پرافتخار ثبت نشده است.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {players.map((player) => (
                <article
                  key={player.id || player.name}
                  className="group relative overflow-hidden rounded-[24px] border border-[#1c477d] bg-gradient-to-br from-[#0a2a5c] via-[#082044] to-[#061a3d] p-6 md:p-7 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2a5fa8] hover:shadow-[0_18px_50px_-14px_rgba(22,133,232,0.45)]"
                >
                  <div className="absolute -top-16 -left-16 h-40 w-40 rounded-full bg-[#1685e8]/25 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
                  <span className="absolute top-0 right-0 left-0 h-[3px] bg-gradient-to-l from-transparent via-[#36a9ff]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />

                  <div className="relative flex flex-col items-center text-center mb-5">
                    <div className="relative mb-4">
                      <span className="absolute -inset-3 rounded-[32px] bg-[#1685e8]/25 blur-2xl" aria-hidden="true" />
                      <div className="relative p-[2.5px] rounded-[26px] bg-gradient-to-br from-[#36a9ff] via-[#1685e8] to-[#ff7900] shadow-[0_14px_30px_-12px_rgba(22,133,232,0.7)]">
                        <div className="w-28 h-28 md:w-32 md:h-32 rounded-[24px] overflow-hidden bg-[#1255b5] text-white font-extrabold text-4xl flex items-center justify-center">
                          {player.photo ? (
                            <img src={apiUrl(player.photo)} alt={player.name} loading="lazy" className="w-full h-full object-cover" />
                          ) : (
                            <span>{player.name.charAt(0)}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <h3 className="text-xl font-extrabold text-[#ffffff]">{player.name}</h3>
                  </div>

                  <div className="relative flex flex-wrap items-center justify-center gap-2 mb-5">
                    {player.ageGroup && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ffb066] bg-[#ff7900]/10 border border-[#ff7900]/30 rounded-full px-3 py-1.5">
                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                        <span>{player.ageGroup}</span>
                      </span>
                    )}
                    {player.belt && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ffffff] bg-[#0b3a78] border border-[#2a5fa8]/60 rounded-full px-3 py-1.5">
                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="8" width="18" height="8" rx="1.5" /><path d="M9 8v8M15 8v8" />
                        </svg>
                        <span>{player.belt}</span>
                        {player.beltColor && (
                          <span className="w-4 h-1.5 rounded-full ring-1 ring-white/20" style={{ backgroundColor: player.beltColor }} />
                        )}
                      </span>
                    )}
                  </div>

                  <div className="relative pt-5 border-t border-[#153c75]">
                    <div className="text-xs font-extrabold text-[#ffffff] mb-3">افتخارات و مدال‌ها</div>
                    <ul className="space-y-2.5">
                      {(player.medals || []).map((medal, i) => {
                        const c = medalColors[medal.kind] || medalColors["برنز"];
                        return (
                          <li key={`${medal.title}-${i}`} className="flex items-start gap-2.5 rounded-xl px-3 py-2 border-r-2" style={{ backgroundColor: c.bg, borderRightColor: c.stroke }}>
                            <MedalIcon kind={medal.kind} />
                            <span className="text-[0.83rem] leading-6 text-[#c5d2e5] font-semibold">
                              <span className="font-extrabold ml-1" style={{ color: c.text }}>مدال {medal.kind}:</span>
                              {medal.title}
                              {(medal.count || 1) > 1 && (
                                <span
                                  className="inline-flex items-center justify-center align-middle mr-1.5 rounded-full border px-2 py-0.5 text-[0.68rem] font-extrabold leading-none"
                                  style={{ color: c.text, borderColor: c.stroke, backgroundColor: "rgba(255,255,255,0.07)" }}
                                >
                                  ×{(medal.count || 1).toLocaleString("fa-IR")}
                                </span>
                              )}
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
        </div>
      </section>

      <section className="relative py-16 md:py-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[32px] border border-[#1c477d] bg-gradient-to-l from-[#06152f] via-[#0a2451] to-[#0b2d60] text-white p-8 md:p-12">
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <div className="absolute -top-20 -right-16 h-56 w-56 rounded-full bg-[#1685e8]/25 blur-3xl" />
              <div className="absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-[#ff7900]/20 blur-3xl" />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(115deg, transparent 0px, transparent 70px, rgba(54,169,255,0.05) 70px, rgba(54,169,255,0.05) 150px)",
                }}
              />
            </div>
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="text-xl md:text-2xl font-extrabold mb-2">می‌خواهی تو هم جزو افتخارات سونامی باشی؟</h3>
                <p className="text-[#c5d2e5] leading-7 text-sm md:text-base">
                  کلاس‌های ما برای رده‌های سنی مختلف باز است؛ کافی است نخستین گام را برداری و به خانواده باشگاه بپیوندی.
                </p>
              </div>
              <Link href="/register" className="btn-primary shrink-0">ثبت‌نام در باشگاه</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
