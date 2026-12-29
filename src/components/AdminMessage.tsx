"use client";

import { useAuth } from "@/lib/auth";

export function AdminMessage() {
  const { user } = useAuth();
  if (!user || user.role === "admin" || user.registrationStatus !== "rejected") return null;

  const reason = (user.rejectionReason || "").trim() || "لطفاً اطلاعات یا مدارک خود را اصلاح و دوباره ارسال کنید.";

  return (
    <div className="card p-5 md:p-6 mb-6 border border-[#5a2c2b] border-r-4 border-r-[#ff7468] bg-[#2e1a1c]">
      <div className="flex items-center gap-3 mb-3">
        <span className="w-10 h-10 rounded-xl bg-[#3a1f20] text-[#ff7468] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </span>
        <div>
          <h2 className="font-extrabold text-[#ffffff]">پیام ادمین</h2>
          <p className="text-xs text-[#ff9a91] mt-0.5">دلیل رد درخواست ثبت‌نام شما</p>
        </div>
      </div>
      <div className="rounded-xl bg-[#06152f] border border-[#5a2c2b]/70 p-4 text-[#ffffff] font-semibold leading-7 whitespace-pre-wrap break-words">
        {reason}
      </div>
    </div>
  );
}
