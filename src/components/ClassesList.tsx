"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import type { ClassItem } from "@/lib/data";
import { WaveLoader } from "@/components/WaveLoader";

export function ClassesList() {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  useEffect(() => {
    api<ClassItem[]>("/api/classes")
      .then(setClasses)
      .catch(() => toast.error("خطا در دریافت اطلاعات کلاس‌ها. مطمئن شوید بک‌اند اجرا شده است."));
  }, []);

  if (classes.length === 0) {
    return <WaveLoader label="در حال بارگذاری کلاس‌ها…" />;
  }

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
      {classes.map((c) => {
        const remaining = c.remaining ?? Math.max(0, c.capacity - (c.enrolledCount ?? c.enrolled ?? 0));
        return (
          <div key={c.id} className="group card p-6 flex flex-col relative overflow-hidden transition-shadow duration-300 hover:shadow-lg">
            <div className="absolute inset-0 origin-bottom-right scale-x-0 scale-y-0 group-hover:scale-x-100 group-hover:scale-y-100 transition-transform duration-500 ease-out" style={{ backgroundColor: `${c.color}18` }} />
            <div className="absolute top-0 right-0 left-0 h-1.5 z-10" style={{ background: c.color }} />

            <div className="relative z-10 flex flex-col flex-1">
              <div className="flex items-start justify-between gap-4 mb-4 pt-2">
                <div>
                  <h2 className="font-extrabold text-[#ffffff] text-[1.15rem] mb-1">{c.title}</h2>
                  <p className="text-sm text-[#c5d2e5]">{c.ageRange}</p>
                </div>
                <span className="shrink-0 px-3 py-1 rounded-full text-xs font-bold" style={{ background: `${c.color}18`, color: c.color }}>
                  {c.level}
                </span>
              </div>
              <p className="text-[#c5d2e5] text-sm leading-7 mb-5 flex-1">{c.description}</p>
              <div className="space-y-2.5 text-sm mb-5">
                <div className="flex items-center justify-between gap-4 text-[#c5d2e5]"><span className="text-[#9fb4d4]">مربی</span><span className="font-semibold text-[#ffffff]">{c.coach}</span></div>
                <div className="flex items-center justify-between gap-4 text-[#c5d2e5]"><span className="text-[#9fb4d4]">روزها</span><span className="font-semibold text-[#ffffff]">{c.days}</span></div>
                <div className="flex items-center justify-between gap-4 text-[#c5d2e5]"><span className="text-[#9fb4d4]">ساعت</span><span className="font-semibold text-[#ffffff]">{c.time}</span></div>
                <div className="flex items-center justify-between gap-4 text-[#c5d2e5]"><span className="text-[#9fb4d4]">ظرفیت باقی‌مانده</span><span className="font-semibold text-[#ffffff]">{remaining.toLocaleString("fa-IR")} نفر</span></div>
              </div>
              <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#153c75]">
                <div>
                  <div className="text-xs text-[#9fb4d4] mb-0.5">{c.feeType === "session" ? "شهریه هر جلسه" : "شهریه ماهانه"}</div>
                  <div className="font-extrabold text-[#ffffff]">{c.price.toLocaleString("fa-IR")} <span className="text-xs font-semibold text-[#c5d2e5]">تومان</span></div>
                </div>
                <Link href="/dashboard/classes" className="btn-primary !py-2.5 !px-4 !text-sm !shadow-none">ثبت‌نام</Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}