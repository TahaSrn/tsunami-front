"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function GroupPhoto() {
  const [src, setSrc] = useState("/achievements-placeholder.svg");
  const [isPlaceholder, setPlaceholder] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/achievements.jpg", { method: "HEAD" })
      .then((res) => {
        if (active && res.ok) {
          setSrc("/achievements.jpg");
          setPlaceholder(false);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="relative h-[340px] sm:h-[440px] lg:h-[540px] w-full overflow-hidden bg-[#06152f]">
      <Image
        src={src}
        alt="عکس گروهی ورزشکاران باشگاه تکواندو سونامی"
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 1120px"
        loading="lazy"
        onError={() => {
          if (!isPlaceholder) {
            setSrc("/achievements-placeholder.svg");
            setPlaceholder(true);
          }
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#06152f]/85 via-[#06152f]/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 p-6 md:p-9 text-white">
        <span className="inline-flex items-center gap-2 bg-white/15 border border-white/20 backdrop-blur-sm text-[#bfe0ff] px-3.5 py-1.5 rounded-full text-xs font-bold mb-3">
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          خانواده باشگاه سونامی
        </span>
        <h2 className="text-xl md:text-3xl font-extrabold">همه بچه‌های باشگاه، یک تیم و یک افتخار</h2>
        {isPlaceholder && (
          <p className="mt-2 text-xs md:text-sm text-[#c5d2e5]">
            جای عکس گروهی واقعی است؛ برای نمایش آن، فایل عکس را با نام <span dir="ltr" className="font-bold text-[#bfe0ff]">achievements.jpg</span> در پوشه <span dir="ltr" className="font-bold text-[#bfe0ff]">public</span> قرار دهید.
          </p>
        )}
      </div>
    </div>
  );
}
