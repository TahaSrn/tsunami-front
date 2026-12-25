export type AgreementInfo = {
  name?: string;
  phone?: string;
  nationalId?: string;
  birthDate?: string;
  belt?: string;
  gender?: string;
  emergencyContact?: string;
  address?: string;
  signed?: boolean;
  submittedAt?: string;
};

export const AGREEMENT_TITLE = "تعهدنامه ورزشکار و آیین‌نامه پذیرش باشگاه تکواندو سونامی";

export const AGREEMENT_CLAUSES = [
  "صحت اطلاعات و مدارک: کلیه اطلاعات فردی، کد ملی، تاریخ تولد، شماره تماس اضطراری، نشانی، عکس بیمه ورزشی معتبر و نامه پزشکی ارسالی، متعلق به اینجانب بوده و در زمان ثبت‌نام معتبر است. در صورت اثبات خلاف یا جعل مدرک، باشگاه مجاز به لغو فوری ثبت‌نام و اخراج ورزشکار بدون بازگشت شهریه است.",
  "اعلام سلامت جسمانی: اینجانب با ارائه نامه پزشکی اعلام می‌دارم که از سلامت جسمانی لازم برای شرکت در تمرینات و فعالیت‌های تکواندو برخوردارم و مسئولیت کامل هرگونه عارضه یا آسیب ناشی از پنهان‌سازی سوابق پزشکی، بیماری یا مصرف دارو بر عهده خودم است.",
  "اطاعت از دستورات استاد و انضباط باشگاه: متعهدم در تمام جلسات تمرین، اردوها، آزمون‌ها و مسابقات، دستورات استاد و کادر باشگاه تکواندو سونامی را رعایت نمایم و از هرگونه پرخاشگری، توهین، تبعیض، ایجاد اختلاف یا رفتار مغایر با اخلاق ورزشی خودداری کنم.",
  "رعایت نکات ایمنی و تجهیزات حفاظتی: استفاده از تجهیزات ایمنی تعیین‌شده توسط باشگاه (محافظ دهان، دستکش، ساق‌بند و سایر محافظ‌ها) در تمرینات و مبارزه الزامی است؛ عدم رعایت این نکات یا استفاده نادرست از تجهیزات، مسئولیت صدمات و خسارات احتمالی را متوجه اینجانب می‌سازد.",
  "مسئولیت حوادث و سلب مسئولیت باشگاه: باشگاه در قبال حوادث، آسیب‌های بدنی یا خساراتی که مبتنی بر خطای ورزشکار، عدم رعایت مقررات ایمنی یا پنهان‌سازی وضعیت سلامتی باشد، مسئولیتی ندارد و اینجانب از طرح هرگونه ادعا، شکایت یا درخواست جبران خسارت در این موارد صرف‌نظر می‌نمایم.",
  "نظم، حضور و ادب ورزشی: متعهدم در ساعات مقرر در محل باشگاه حضور یابم، لباس تمرین مناسب بپوشم و در صورت تأخیر، غیبت یا ترک تمرین، مراتب را از پیش با استاد هماهنگ کنم. تکرار غیبت یا بی‌نظمی، مجوز اخطار کتبی و در صورت ادامه، لغو عضویت را به باشگاه می‌دهد.",
  "مقررات مالی و صحت رسید پرداخت: متعهدم شهریه کلاس‌ها و هزینه‌های اعلام‌شده را در موعد مقرر پرداخت نمایم و مسئولیت صحت عکس رسید ارسالی بر عهده اینجانب است. ارسال رسید جعلی یا دست‌کاری‌شده موجب لغو فوری عضویت و پیگرد قانونی می‌شود.",
  "پذیرش آیین‌نامه و مدت اعتبار: اینجانب متن کامل این تعهدنامه و آیین‌نامه انضباطی باشگاه را مطالعه نموده، با تمام مفاد آن موافقت و با پذیرش چک‌باکس موافقت در سامانه، آن را تأیید می‌نمایم. این تعهدنامه از تاریخ ثبت در سامانه تا پایان عضویت در باشگاه معتبر و لازم‌الاجرا است.",
];

const escapeHtml = (value?: string) =>
  String(value || "-").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char] || char));

export function buildAgreementHtml(info: AgreementInfo) {
  const rows: [string, string | undefined][] = [
    ["نام و نام خانوادگی", info.name],
    ["کد ملی", info.nationalId],
    ["شماره موبایل", info.phone],
    ["تاریخ تولد", info.birthDate],
    ["درجه کمربند", info.belt],
    ["شماره تماس اضطراری", info.emergencyContact],
    ["نشانی", info.address],
  ];
  const dateText = info.submittedAt
    ? new Date(info.submittedAt).toLocaleDateString("fa-IR", { year: "numeric", month: "long", day: "numeric" })
    : new Date().toLocaleDateString("fa-IR", { year: "numeric", month: "long", day: "numeric" });

  return `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${AGREEMENT_TITLE}</title>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600;700;800&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; }
  body { font-family: Vazirmatn, Vazir, Tahoma, sans-serif; color: #162b3d; background: #eef2f5; margin: 0; padding: 32px 16px; line-height: 1.9; }
  .toolbar { max-width: 840px; margin: 0 auto 16px; display: flex; gap: 12px; justify-content: flex-start; }
  .toolbar button { font-family: inherit; font-weight: 700; font-size: 13px; background: #1a9e8f; color: #fff; border: 0; border-radius: 10px; padding: 10px 18px; cursor: pointer; }
  .paper { max-width: 840px; margin: 0 auto; background: #fff; border: 2px solid #16324a; border-radius: 6px; padding: 42px 46px; box-shadow: 0 12px 36px rgba(16,32,51,.12); }
  .head { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; border-bottom: 3px double #16324a; padding-bottom: 18px; margin-bottom: 24px; }
  .club { font-size: 13px; color: #5b7082; font-weight: 600; }
  h1 { font-size: 21px; margin: 6px 0 2px; color: #102033; }
  .code { font-size: 12px; color: #6a7c8d; white-space: nowrap; }
  .intro { font-size: 14px; color: #24384a; margin: 0 0 18px; }
  .info { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 22px; background: #f7fafc; border: 1px solid #dce6ed; border-radius: 10px; padding: 14px 18px; margin-bottom: 22px; font-size: 13px; }
  .info div { display: flex; gap: 8px; }
  .info b { color: #102033; min-width: 92px; }
  .info span { color: #42586b; }
  h2 { font-size: 15px; color: #102033; margin: 0 0 10px; }
  ol { padding-right: 22px; margin: 0; font-size: 13px; }
  li { margin-bottom: 11px; text-align: justify; }
  .accept { margin-top: 30px; padding: 13px 16px; border-radius: 10px; font-size: 13px; font-weight: 700; background: #e9f9f1; color: #146b50; border: 1px solid #bfe9d5; }
  .accept.pending { background: #fff7e6; color: #9a6200; border-color: #f0dcb0; }
  .footer { margin-top: 30px; padding-top: 12px; border-top: 1px solid #dce6ed; font-size: 11px; color: #8192a1; text-align: center; }
  @media print {
    body { background: #fff; padding: 0; }
    .toolbar { display: none; }
    .paper { border: 0; box-shadow: none; border-radius: 0; padding: 10mm; max-width: none; }
  }
</style>
</head>
<body>
  <div class="toolbar"><button type="button" onclick="window.print()">چاپ / ذخیره به‌عنوان PDF</button></div>
  <main class="paper">
    <header class="head">
      <div>
        <div class="club">باشگاه تکواندو سونامی · سامانه ثبت‌نام ورزشکاران</div>
        <h1>${AGREEMENT_TITLE}</h1>
      </div>
      <div class="code">شماره سند: ${escapeHtml(info.nationalId || "ثبت‌نام آنلاین")}<br/>تاریخ: ${dateText}</div>
    </header>
    <p class="intro">اینجانب <b>${escapeHtml(info.name)}</b> با کد ملی <b dir="ltr">${escapeHtml(info.nationalId)}</b>، با آگاهی کامل از مفاد زیر و پس از مطالعه آیین‌نامه باشگاه، این تعهدنامه را می‌پذیرم:</p>
    <section class="info">
      ${rows.map(([label, value]) => `<div><b>${label}:</b><span dir="${label === "کد ملی" || label === "شماره موبایل" || label === "شماره تماس اضطراری" ? "ltr" : "rtl"}">${escapeHtml(value)}</span></div>`).join("")}
    </section>
    <h2>مفاد تعهد و قوانین پذیرش</h2>
    <ol>${AGREEMENT_CLAUSES.map((clause) => `<li>${escapeHtml(clause)}</li>`).join("")}</ol>
    <div class="accept ${info.signed ? "" : "pending"}">
      ${info.signed ? "وضعیت پذیرش: اینجانب با تمام مفاد فوق و قوانین باشگاه موافقت نموده و تعهدنامه به‌صورت الکترونیکی تأیید شده است." : "وضعیت پذیرش: این سند پیش‌نمایش تعهدنامه است و پس از تکمیل پروفایل و تأیید چک‌باکس موافقت، به‌عنوان تعهدنامه پذیرفته‌شده ثبت می‌شود."}
    </div>
    <div class="footer">این تعهدنامه به‌صورت الکترونیکی در سامانه باشگاه تکواندو سونامی ثبت و نزد ادمین پرونده نگهداری می‌شود.</div>
  </main>
</body>
</html>`;
}

