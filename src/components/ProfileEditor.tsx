"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import DatePicker, { DateObject } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import toast from "react-hot-toast";
import { useAuth, resolveMediaUrl } from "@/lib/auth";
import { AGREEMENT_CLAUSES, AGREEMENT_TITLE } from "@/lib/agreement";
import { BELTS } from "@/lib/data";

const REQUIRED_FIELDS: { key: keyof FormState; label: string }[] = [
  { key: "name", label: "نام و نام خانوادگی" },
  { key: "phone", label: "شماره موبایل" },
  { key: "nationalId", label: "کد ملی" },
  { key: "birthDate", label: "تاریخ تولد" },
  { key: "gender", label: "جنسیت" },
  { key: "belt", label: "کمربند" },
  { key: "emergencyContact", label: "شماره تماس اضطراری" },
  { key: "address", label: "آدرس" },
];

type FormState = {
  name: string;
  phone: string;
  email: string;
  birthDate: string;
  nationalId: string;
  gender: "" | "male" | "female";
  belt: string;
  emergencyContact: string;
  address: string;
  bio: string;
};

const normalizeDigits = (value: string) => value.replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString());

function DocumentUpload({
  label,
  description,
  preview,
  hasExisting,
  onSelect,
}: {
  label: string;
  description: string;
  preview: string;
  hasExisting: boolean;
  onSelect: (file: File) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="rounded-2xl border border-dashed border-[#1c477d] bg-[#071a36] p-5">
      <div className="flex items-start gap-4">
        <div className="w-20 h-20 rounded-xl bg-[#082d60] border border-[#1c477d] overflow-hidden flex items-center justify-center shrink-0">
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt={label} className="w-full h-full object-cover" />
          ) : (
            <svg viewBox="0 0 24 24" className="w-7 h-7 text-[#7c94b8]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-bold text-[#ffffff] text-sm">{label} <span className="text-[#ff7468]">*</span></div>
          <p className="text-xs text-[#9fb4d4] leading-6 mt-1">{description}</p>
          <input ref={ref} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) onSelect(f); }} />
          <button type="button" onClick={() => ref.current?.click()} className="btn-secondary !py-2 !px-4 !text-xs !rounded-xl mt-3">
            {hasExisting ? "تعویض عکس" : "انتخاب عکس"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProfileEditor({ redirectTo = "/dashboard" }: { redirectTo?: string }) {
  const { user, updateProfile, changePassword } = useAuth();
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    birthDate: "",
    nationalId: "",
    gender: "",
    belt: "",
    emergencyContact: "",
    address: "",
    bio: "",
  });
  const [avatarPreview, setAvatarPreview] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [insuranceFile, setInsuranceFile] = useState<File | null>(null);
  const [insurancePreview, setInsurancePreview] = useState("");
  const [medicalFile, setMedicalFile] = useState<File | null>(null);
  const [medicalPreview, setMedicalPreview] = useState("");
  const [agreement, setAgreement] = useState(false);
  const [saving, setSaving] = useState(false);
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [savingPassword, setSavingPassword] = useState(false);
  const savingRef = useRef(false);
  const savingPasswordRef = useRef(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        phone: user.phone || "",
        email: user.email || "",
        birthDate: user.birthDate || "",
        nationalId: user.nationalId || "",
        gender: (user.gender as "" | "male" | "female") || "",
        belt: user.belt || "",
        emergencyContact: user.emergencyContact || "",
        address: user.address || "",
        bio: user.bio || "",
      });
      setAvatarPreview(user.avatar ? resolveMediaUrl(user.avatar) : "");
      setInsurancePreview(user.insurancePhoto ? resolveMediaUrl(user.insurancePhoto) : "");
      setMedicalPreview(user.medicalLetterPhoto ? resolveMediaUrl(user.medicalLetterPhoto) : "");
      setAgreement(Boolean(user.agreementAccepted));
      setAvatarFile(null);
      setInsuranceFile(null);
      setMedicalFile(null);
      setRemoveAvatar(false);
    }
  }, [user]);

  if (!user) return null;

  const isAdmin = user.role === "admin";
  const status = user.registrationStatus || "incomplete";

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const checkImage = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("لطفاً یک فایل تصویری انتخاب کنید.");
      return false;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error("حجم عکس باید کمتر از ۲ مگابایت باشد.");
      return false;
    }
    return true;
  };

  const onPickPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !checkImage(file)) return;
    setAvatarFile(file);
    setRemoveAvatar(false);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const removePhoto = () => {
    setAvatarFile(null);
    setAvatarPreview("");
    setRemoveAvatar(true);
    if (fileRef.current) fileRef.current.value = "";
  };

  const onPickDocument = (kind: "insurance" | "medical", file: File) => {
    if (!checkImage(file)) return;
    const url = URL.createObjectURL(file);
    if (kind === "insurance") {
      setInsuranceFile(file);
      setInsurancePreview(url);
    } else {
      setMedicalFile(file);
      setMedicalPreview(url);
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingRef.current) return;
    const phone = normalizeDigits(form.phone.trim());
    const nationalId = normalizeDigits(form.nationalId.trim());
    const emergencyContact = normalizeDigits(form.emergencyContact.trim());

    if (isAdmin) {
      if (!form.name.trim()) {
        toast.error("نام و نام خانوادگی الزامی است.");
        return;
      }
      if (!/^09\d{9}$/.test(phone)) {
        toast.error("شماره موبایل معتبر نیست.");
        return;
      }
    } else {
      const missing = REQUIRED_FIELDS.filter(({ key }) => {
        const value = key === "phone" ? phone : key === "nationalId" ? nationalId : key === "emergencyContact" ? emergencyContact : String(form[key] || "").trim();
        return !value;
      }).map((f) => f.label);
      if (!insurancePreview && !insuranceFile) missing.push("عکس بیمه ورزشی");
      if (!medicalPreview && !medicalFile) missing.push("عکس نامه پزشکی");
      if (!agreement) missing.push("موافقت با تعهدنامه و قوانین باشگاه");
      if (missing.length) {
        toast.error("تکمیل پروفایل ممکن نشد؛ موارد الزامی را وارد کنید: " + missing.join("، "));
        return;
      }
      if (!/^09\d{9}$/.test(phone)) {
        toast.error("شماره موبایل معتبر نیست.");
        return;
      }
    }

    savingRef.current = true;
    setSaving(true);
    try {
      const res = await updateProfile(
        {
          name: form.name.trim(),
          phone,
          email: form.email.trim(),
          birthDate: form.birthDate,
          nationalId,
          gender: form.gender || undefined,
          belt: form.belt,
          emergencyContact,
          address: form.address.trim(),
          bio: form.bio.trim(),
          agreementAccepted: isAdmin ? undefined : agreement,
        },
        { avatar: avatarFile, insurancePhoto: insuranceFile, medicalLetterPhoto: medicalFile },
        removeAvatar
      );
      if (!res.ok) {
        toast.error(res.error || "خطا در ذخیره اطلاعات.");
        return;
      }
      setAvatarFile(null);
      setInsuranceFile(null);
      setMedicalFile(null);
      setRemoveAvatar(false);
      if (fileRef.current) fileRef.current.value = "";
      toast.success(isAdmin ? "اطلاعات پروفایل با موفقیت ذخیره شد." : "اطلاعات شما ارسال شد و در انتظار تأیید ادمین است.");
      router.push(redirectTo);
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  const onPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingPasswordRef.current) return;
    if (!passwords.current) {
      toast.error("رمز عبور فعلی را وارد کنید.");
      return;
    }
    if (passwords.next.length < 8) {
      toast.error("رمز عبور جدید باید حداقل ۸ کاراکتر باشد.");
      return;
    }
    if (passwords.next !== passwords.confirm) {
      toast.error("رمز عبور جدید و تکرار آن یکسان نیستند.");
      return;
    }
    savingPasswordRef.current = true;
    setSavingPassword(true);
    try {
      const res = await changePassword(passwords.current, passwords.next);
      if (!res.ok) {
        toast.error(res.error || "خطا در تغییر رمز عبور.");
        return;
      }
      setPasswords({ current: "", next: "", confirm: "" });
      toast.success("رمز عبور با موفقیت تغییر یافت.");
    } finally {
      savingPasswordRef.current = false;
      setSavingPassword(false);
    }
  };

  const parseBirthDate = (value: string) => {
    if (!value) return null;
    const clean = value.replace(/-/g, "/").trim();
    const parts = clean.split("/");
    const format = parts[0]?.length === 4 ? "YYYY/MM/DD" : "DD/MM/YYYY";
    try {
      return new DateObject({ date: clean, format, calendar: persian, locale: persian_fa });
    } catch {
      return null;
    }
  };

  const birthDateValue = parseBirthDate(form.birthDate);
  const req = (key: keyof FormState) => (isAdmin ? undefined : true);

  return (
    <div className="space-y-6">
      {!isAdmin && (
        <div className={`card p-5 md:p-6 border-r-4 ${
          status === "approved" ? "border-r-[#ff7900] bg-[#0e2f66]" : status === "rejected" ? "border-r-[#ff7468] bg-[#2e1a1c]" : status === "pending" ? "border-r-[#f0b429] bg-[#2a2110]" : "border-r-[#36a9ff] bg-[#0b3268]"
        }`}>
          <div className="flex items-start gap-3.5">
            <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              status === "approved" ? "bg-[#0e2f66] text-[#36a9ff]" : status === "rejected" ? "bg-[#3a1f20] text-[#ff7468]" : status === "pending" ? "bg-[#3a2e12] text-[#ffc857]" : "bg-[#0e2f66] text-[#36a9ff]"
            }`}>
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {status === "approved" ? <path d="m5 12 4.5 4.5L19 7" /> : status === "rejected" ? <path d="M12 8v5M12 17h.01M10.3 3.9 2.5 17.5A2 2 0 0 0 4.2 20.5h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /> : <circle cx="12" cy="12" r="9" />}
              </svg>
            </span>
            <div>
              <h2 className="font-extrabold text-[#ffffff]">
                {status === "approved" ? "ثبت‌نام شما توسط ادمین تأیید شده است" : status === "rejected" ? "ثبت‌نام شما رد شده است" : status === "pending" ? "اطلاعات شما در انتظار تأیید ادمین است" : "تکمیل پروفایل و ثبت‌نام"}
              </h2>
              <p className="text-sm text-[#c5d2e5] leading-7 mt-1">
                {status === "approved"
                  ? "اکنون می‌توانید در کلاس‌های باشگاه ثبت‌نام کنید."
                  : status === "rejected"
                  ? `${user.rejectionReason || "لطفاً اطلاعات یا مدارک خود را اصلاح و دوباره ارسال کنید."} پس از اصلاح، دوباره برای تأیید ارسال کنید.`
                  : status === "pending"
                  ? "مدارک و تعهدنامه شما برای ادمین ارسال شده است. تا زمانی که تأیید نشود، امکان ثبت‌نام در کلاس وجود ندارد."
                  : "برای ارسال پرونده به ادمین، همه فیلدهای الزامی، عکس بیمه ورزشی، عکس نامه پزشکی و تعهدنامه را تکمیل کنید."}
              </p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-6">
        <div className="card p-6 md:p-7">
          <h2 className="font-bold text-[#ffffff] text-lg mb-5">عکس پروفایل</h2>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-28 h-28 rounded-3xl bg-[#071a36] border border-[#1c477d] overflow-hidden flex items-center justify-center text-4xl font-extrabold text-[#36a9ff] shrink-0">
              {avatarPreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatarPreview} alt="تصویر پروفایل" className="w-full h-full object-cover" />
              ) : (
                (form.name || "؟").slice(0, 1)
              )}
            </div>
            <div className="flex-1">
              <p className="text-[#c5d2e5] text-sm leading-7 mb-4">
                یک عکس واضح برای پروفایل خود انتخاب کنید. این عکس در پنل کاربری شما نمایش داده می‌شود. (حداکثر ۲ مگابایت، فرمت JPG/PNG)
              </p>
              <div className="flex flex-wrap gap-3">
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPickPhoto} />
                <button type="button" onClick={() => fileRef.current?.click()} className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none">
                  {(avatarPreview || user.avatar) && !removeAvatar ? "ویرایش عکس" : "انتخاب عکس"}
                </button>
                {(avatarPreview || user.avatar) && !removeAvatar && (
                  <button type="button" onClick={removePhoto} className="btn-secondary !py-2.5 !px-5 !text-sm">
                    حذف عکس
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="card p-6 md:p-7">
          <h2 className="font-bold text-[#ffffff] text-lg mb-1">اطلاعات فردی</h2>
          <p className="text-sm text-[#9fb4d4] mb-6">
            {isAdmin ? "اطلاعات فردی خود را ویرایش کنید." : "تمام فیلدهای ستاره‌دار الزامی هستند و برای تأیید ثبت‌نام نزد ادمین ارسال می‌شوند."}
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="input-label" htmlFor="name">نام و نام خانوادگی {!isAdmin && <span className="text-[#ff7468]">*</span>}</label>
              <input id="name" className="input-field" value={form.name} onChange={set("name")} required />
            </div>
            <div>
              <label className="input-label" htmlFor="phone">شماره موبایل {!isAdmin && <span className="text-[#ff7468]">*</span>}</label>
              <input id="phone" className="input-field" value={form.phone} onChange={set("phone")} dir="ltr" required />
            </div>
            <div>
              <label className="input-label" htmlFor="email">ایمیل (اختیاری)</label>
              <input id="email" type="email" className="input-field" value={form.email} onChange={set("email")} dir="ltr" placeholder="name@example.com" />
            </div>
            <div>
              <label className="input-label">تاریخ تولد {!isAdmin && <span className="text-[#ff7468]">*</span>}</label>
              <DatePicker
                value={birthDateValue}
                onChange={(date: DateObject | null) => {
                  setForm((f) => ({ ...f, birthDate: date ? date.format("DD/MM/YYYY") : "" }));
                }}
                calendar={persian}
                locale={persian_fa}
                format="DD/MM/YYYY"
                calendarPosition="bottom-right"
                inputClass="input-field !text-right"
                containerClassName="w-full"
                containerStyle={{ width: "100%" }}
                style={{ width: "100%" }}
                placeholder="مثال: 14/06/1385"
                editable={false}
                required={req("birthDate")}
                portal
                zIndex={200}
              />
            </div>
            <div>
              <label className="input-label" htmlFor="nationalId">کد ملی {!isAdmin && <span className="text-[#ff7468]">*</span>}</label>
              <input id="nationalId" className="input-field" value={form.nationalId} onChange={set("nationalId")} dir="ltr" placeholder="کد ملی" required={req("nationalId")} />
            </div>
            <div>
              <label className="input-label" htmlFor="gender">جنسیت {!isAdmin && <span className="text-[#ff7468]">*</span>}</label>
              <select id="gender" className="input-field" value={form.gender} onChange={set("gender")} required={req("gender")}>
                <option value="">انتخاب کنید</option>
                <option value="male">آقا</option>
                <option value="female">خانم</option>
              </select>
            </div>
            <div>
              <label className="input-label" htmlFor="belt">درجه کمربند {!isAdmin && <span className="text-[#ff7468]">*</span>}</label>
              <select id="belt" className="input-field" value={form.belt} onChange={set("belt")} required={req("belt")}>
                <option value="">انتخاب کنید</option>
                {BELTS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="input-label" htmlFor="emergencyContact">شماره تماس اضطراری {!isAdmin && <span className="text-[#ff7468]">*</span>}</label>
              <input id="emergencyContact" className="input-field" value={form.emergencyContact} onChange={set("emergencyContact")} dir="ltr" placeholder="شماره یکی از نزدیکان" required={req("emergencyContact")} />
            </div>
            <div className="sm:col-span-2">
              <label className="input-label" htmlFor="address">آدرس {!isAdmin && <span className="text-[#ff7468]">*</span>}</label>
              <input id="address" className="input-field" value={form.address} onChange={set("address")} placeholder="آدرس محل سکونت..." required={req("address")} />
            </div>
            <div className="sm:col-span-2">
              <label className="input-label" htmlFor="bio">درباره من (اختیاری)</label>
              <textarea id="bio" className="input-field min-h-[110px] resize-y" value={form.bio} onChange={set("bio")} placeholder="مثلاً هدف ورزشی، سابقه تمرین یا توضیح کوتاه..." />
            </div>
          </div>
        </div>

        {!isAdmin && (
          <>
            <div className="card p-6 md:p-7">
              <h2 className="font-bold text-[#ffffff] text-lg mb-1">مدارک ورزشی و پزشکی</h2>
              <p className="text-sm text-[#9fb4d4] mb-5">
                این دو مدرک برای بررسی پرونده توسط ادمین الزامی است. عکس‌ها باید واضح و خوانا باشند (حداکثر ۲ مگابایت).
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <DocumentUpload
                  label="عکس بیمه ورزشی"
                  description="تصویر کارت یا سند بیمه ورزشی معتبر ورزشکار"
                  preview={insurancePreview}
                  hasExisting={Boolean(insurancePreview)}
                  onSelect={(file) => onPickDocument("insurance", file)}
                />
                <DocumentUpload
                  label="عکس نامه پزشکی"
                  description="تصویر گواهی یا نامه پزشکی مبنی بر آمادگی جسمانی"
                  preview={medicalPreview}
                  hasExisting={Boolean(medicalPreview)}
                  onSelect={(file) => onPickDocument("medical", file)}
                />
              </div>
            </div>

            <div className="card p-6 md:p-7">
              <h2 className="font-bold text-[#ffffff] text-lg mb-1">تعهدنامه و قوانین باشگاه</h2>
              <p className="text-xs text-[#9fb4d4]">{AGREEMENT_TITLE}</p>
              <div className="mt-4 bg-[#071a36] border border-[#1c477d] rounded-2xl p-5 text-sm text-[#c5d2e5] leading-8 space-y-2.5 max-h-[420px] overflow-y-auto">
                <p className="font-bold text-[#ffffff]">اینجانب با مطالعه مفاد زیر، تعهد می‌نمایم:</p>
                {AGREEMENT_CLAUSES.map((clause, index) => (
                  <p key={index}>{(index + 1).toLocaleString("fa-IR")}. {clause}</p>
                ))}
              </div>
              <label className="mt-5 flex items-start gap-3 cursor-pointer select-none">
                <input type="checkbox" checked={agreement} onChange={(e) => setAgreement(e.target.checked)} className="sr-only" />
                <span className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${agreement ? "bg-[#ff7900] border-[#ff7900] text-[#06152f]" : "bg-[#082d60] border-[#2a5fa8] text-transparent"}`}>
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7" /></svg>
                </span>
                <span className="text-sm font-bold text-[#ffffff] leading-7">با تمام مفاد تعهدنامه و قوانین باشگاه موافقت نموده و آن را می‌پذیرم <span className="text-[#ff7468]">*</span></span>
              </label>
            </div>
          </>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? "در حال ارسال..." : isAdmin ? "ذخیره تغییرات" : status === "pending" || status === "approved" ? "ذخیره و به‌روزرسانی اطلاعات" : "ارسال اطلاعات برای تأیید ادمین"}
          </button>
          <p className="text-xs text-[#9fb4d4]">
            {isAdmin ? "تغییرات در حساب شما ذخیره می‌شود." : "پس از ارسال، ادمین پرونده شما را بررسی و تأیید می‌کند."}
          </p>
        </div>
      </form>

      {user.hasPassword && (
      <form onSubmit={onPasswordSubmit} className="card p-6 md:p-7 border-t-4 border-t-[#ff7900]">
        <div className="flex items-center gap-3 mb-1">
          <span className="w-10 h-10 rounded-xl bg-[#0e2f66] text-[#36a9ff] flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /><path d="M12 15v2" />
            </svg>
          </span>
          <h2 className="font-bold text-[#ffffff] text-lg">تغییر رمز عبور</h2>
        </div>
        <p className="text-sm text-[#9fb4d4] mb-6">برای امنیت حساب خود، رمز عبور را دوره‌ای به‌روزرسانی کنید (حداقل ۸ کاراکتر).</p>
        <div className="grid sm:grid-cols-3 gap-5">
          <div>
            <label className="input-label" htmlFor="currentPassword">رمز عبور فعلی *</label>
            <input id="currentPassword" type="password" autoComplete="current-password" className="input-field" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} placeholder="رمز فعلی" required />
          </div>
          <div>
            <label className="input-label" htmlFor="newPassword">رمز عبور جدید *</label>
            <input id="newPassword" type="password" autoComplete="new-password" className="input-field" value={passwords.next} onChange={(e) => setPasswords({ ...passwords, next: e.target.value })} placeholder="حداقل ۸ کاراکتر" required />
          </div>
          <div>
            <label className="input-label" htmlFor="confirmPassword">تکرار رمز جدید *</label>
            <input id="confirmPassword" type="password" autoComplete="new-password" className="input-field" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} placeholder="تکرار رمز جدید" required />
          </div>
        </div>
        <div className="mt-5">
          <button type="submit" disabled={savingPassword} className="btn-secondary !py-3 !px-5 !text-sm">
            {savingPassword ? "در حال به‌روزرسانی..." : "تغییر رمز عبور"}
          </button>
        </div>
      </form>
      )}
    </div>
  );
}
