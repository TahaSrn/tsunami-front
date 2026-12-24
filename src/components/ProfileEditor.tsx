"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import DatePicker, { DateObject } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import toast from "react-hot-toast";
import { useAuth, resolveMediaUrl } from "@/lib/auth";
import { BELTS } from "@/lib/data";

export function ProfileEditor({ redirectTo = "/dashboard" }: { redirectTo?: string }) {
  const { user, updateProfile, changePassword } = useAuth();
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    birthDate: "",
    nationalId: "",
    gender: "" as "" | "male" | "female",
    belt: "",
    emergencyContact: "",
    address: "",
    bio: "",
  });
  const [avatarPreview, setAvatarPreview] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [saving, setSaving] = useState(false);
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [savingPassword, setSavingPassword] = useState(false);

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
      setAvatarFile(null);
      setRemoveAvatar(false);
    }
  }, [user]);

  if (!user) return null;

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onPickPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("لطفاً یک فایل تصویری انتخاب کنید.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error("حجم عکس باید کمتر از ۲ مگابایت باشد.");
      return;
    }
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

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("نام و نام خانوادگی الزامی است.");
      return;
    }
    if (!/^09\d{9}$/.test(form.phone.trim())) {
      toast.error("شماره موبایل معتبر نیست.");
      return;
    }
    setSaving(true);
    const res = await updateProfile(
      {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        birthDate: form.birthDate,
        nationalId: form.nationalId.trim(),
        gender: form.gender || undefined,
        belt: form.belt,
        emergencyContact: form.emergencyContact.trim(),
        address: form.address.trim(),
        bio: form.bio.trim(),
      },
      avatarFile,
      removeAvatar
    );
    setSaving(false);
    if (!res.ok) {
      toast.error(res.error || "خطا در ذخیره اطلاعات.");
      return;
    }
    setAvatarFile(null);
    setRemoveAvatar(false);
    if (fileRef.current) fileRef.current.value = "";
    toast.success("اطلاعات پروفایل با موفقیت ذخیره شد.");
    router.push(redirectTo);
  };

  const onPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
    setSavingPassword(true);
    const res = await changePassword(passwords.current, passwords.next);
    setSavingPassword(false);
    if (!res.ok) {
      toast.error(res.error || "خطا در تغییر رمز عبور.");
      return;
    }
    setPasswords({ current: "", next: "", confirm: "" });
    toast.success("رمز عبور با موفقیت تغییر یافت.");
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

  return (
    <div className="space-y-6">
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="card p-6 md:p-7">
          <h2 className="font-bold text-[#102033] text-lg mb-5">عکس پروفایل</h2>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-28 h-28 rounded-3xl bg-[#eef5f7] border border-[#dbe7ee] overflow-hidden flex items-center justify-center text-4xl font-extrabold text-[#5aa8a0] shrink-0">
              {avatarPreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatarPreview} alt="تصویر پروفایل" className="w-full h-full object-cover" />
              ) : (
                (form.name || "؟").slice(0, 1)
              )}
            </div>
            <div className="flex-1">
              <p className="text-[#5a6d7f] text-sm leading-7 mb-4">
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
          <h2 className="font-bold text-[#102033] text-lg mb-1">اطلاعات فردی</h2>
          <p className="text-sm text-[#7a8a99] mb-6">این اطلاعات برای پرونده و ارتباط باشگاه با شما استفاده می‌شود.</p>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="input-label" htmlFor="name">نام و نام خانوادگی *</label>
              <input id="name" className="input-field" value={form.name} onChange={set("name")} required />
            </div>
            <div>
              <label className="input-label" htmlFor="phone">شماره موبایل *</label>
              <input id="phone" className="input-field" value={form.phone} onChange={set("phone")} dir="ltr" required />
            </div>
            <div>
              <label className="input-label" htmlFor="email">ایمیل</label>
              <input id="email" type="email" className="input-field" value={form.email} onChange={set("email")} dir="ltr" placeholder="name@example.com" />
            </div>
            <div>
              <label className="input-label">تاریخ تولد</label>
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
                portal
                zIndex={200}
              />
            </div>
            <div>
              <label className="input-label" htmlFor="nationalId">کد ملی</label>
              <input id="nationalId" className="input-field" value={form.nationalId} onChange={set("nationalId")} dir="ltr" placeholder="کد ملی" />
            </div>
            <div>
              <label className="input-label" htmlFor="gender">جنسیت</label>
              <select id="gender" className="input-field" value={form.gender} onChange={set("gender")}>
                <option value="">انتخاب کنید</option>
                <option value="male">آقا</option>
                <option value="female">خانم</option>
              </select>
            </div>
            <div>
              <label className="input-label" htmlFor="belt">درجه کمربند</label>
              <select id="belt" className="input-field" value={form.belt} onChange={set("belt")}>
                <option value="">انتخاب کنید</option>
                {BELTS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="input-label" htmlFor="emergencyContact">شماره تماس اضطراری</label>
              <input id="emergencyContact" className="input-field" value={form.emergencyContact} onChange={set("emergencyContact")} dir="ltr" placeholder="شماره یکی از نزدیکان" />
            </div>
            <div className="sm:col-span-2">
              <label className="input-label" htmlFor="address">آدرس</label>
              <input id="address" className="input-field" value={form.address} onChange={set("address")} placeholder="آدرس محل سکونت..." />
            </div>
            <div className="sm:col-span-2">
              <label className="input-label" htmlFor="bio">درباره من (اختیاری)</label>
              <textarea id="bio" className="input-field min-h-[110px] resize-y" value={form.bio} onChange={set("bio")} placeholder="مثلاً هدف ورزشی، سابقه تمرین یا توضیح کوتاه..." />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary" disabled={saving}>{saving ? "در حال ذخیره..." : "ذخیره تغییرات"}</button>
          <p className="text-xs text-[#7a8a99]">تغییرات در حساب شما ذخیره می‌شود.</p>
        </div>
      </form>

      <form onSubmit={onPasswordSubmit} className="card p-6 md:p-7 border-t-4 border-t-[#1a9e8f]">
        <div className="flex items-center gap-3 mb-1">
          <span className="w-10 h-10 rounded-xl bg-[#e6f7f5] text-[#1a9e8f] flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /><path d="M12 15v2" />
            </svg>
          </span>
          <h2 className="font-bold text-[#102033] text-lg">تغییر رمز عبور</h2>
        </div>
        <p className="text-sm text-[#7a8a99] mb-6">برای امنیت حساب خود، رمز عبور را دوره‌ای به‌روزرسانی کنید (حداقل ۸ کاراکتر).</p>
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
    </div>
  );
}