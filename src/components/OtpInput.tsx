"use client";

import { useEffect, useId, useRef, useState } from "react";

export type OtpStatus = "idle" | "loading" | "success" | "error";

type OtpInputProps = {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  status?: OtpStatus;
  disabled?: boolean;
  autoFocus?: boolean;
  name?: string;
  ariaLabel?: string;
};

function filterDigits(raw: string) {
  return raw.replace(/[^0-9۰-۹٠-٩]/g, "");
}

export function OtpInput({
  value,
  onChange,
  length = 6,
  status = "idle",
  disabled = false,
  autoFocus = true,
  name = "otp",
  ariaLabel = "کد تایید",
}: OtpInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const gradId = `otp-grad-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const interactive = !disabled && status !== "loading" && status !== "success";
  const digits = Array.from({ length }, (_, index) => value[index] ?? "");
  const activeIndex = interactive && status !== "error" && value.length < length ? value.length : -1;

  return (
    <div
      className={`otp-root relative ${focused ? "is-focused" : ""} ${
        status === "loading"
          ? "is-loading"
          : status === "success"
            ? "is-success"
            : status === "error"
              ? "is-error"
              : ""
      }`}
    >
      <div className="otp-shell relative overflow-hidden rounded-2xl border-2 border-[#1c477d] bg-[#071a36] p-4">
        <svg className="otp-tide" viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden="true">
          <g className="otp-wave-drift">
            <path d="M0,22 Q50,10 100,22 T200,22 T300,22 T400,22 T500,22 T600,22 T700,22 T800,22 L800,40 L0,40 Z" fill="#1685e8" />
          </g>
        </svg>

        <svg className="otp-surge" viewBox="0 0 800 200" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--otp-wave-top)" />
              <stop offset="100%" stopColor="var(--otp-wave-bottom)" />
            </linearGradient>
          </defs>
          <g className="otp-wave-drift otp-wave-drift-slow">
            <path
              d="M0,52 Q50,26 100,52 T200,52 T300,52 T400,52 T500,52 T600,52 T700,52 T800,52 L800,200 L0,200 Z"
              fill="#ffffff"
              opacity="0.16"
            />
          </g>
          <g className="otp-wave-drift">
            <path
              d="M0,30 Q50,4 100,30 T200,30 T300,30 T400,30 T500,30 T600,30 T700,30 T800,30 L800,200 L0,200 Z"
              fill={`url(#${gradId})`}
            />
            <path
              d="M0,30 Q50,4 100,30 T200,30 T300,30 T400,30 T500,30 T600,30 T700,30 T800,30"
              fill="none"
              stroke="var(--otp-crest)"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        </svg>

        <span className="otp-bubbles" aria-hidden="true">
          <span className="otp-bubble" style={{ left: "10%", width: 7, height: 7, animationDelay: "0.05s" }} />
          <span className="otp-bubble" style={{ left: "27%", width: 5, height: 5, animationDelay: "0.22s" }} />
          <span className="otp-bubble" style={{ left: "44%", width: 9, height: 9, animationDelay: "0.12s" }} />
          <span className="otp-bubble" style={{ left: "62%", width: 6, height: 6, animationDelay: "0.32s" }} />
          <span className="otp-bubble" style={{ left: "79%", width: 8, height: 8, animationDelay: "0.18s" }} />
          <span className="otp-bubble" style={{ left: "91%", width: 5, height: 5, animationDelay: "0.4s" }} />
        </span>

        <div
          className="otp-cells relative z-10"
          style={{ gridTemplateColumns: `repeat(${length}, minmax(0, 1fr))` }}
        >
          {digits.map((digit, index) => (
            <div
              key={index}
              className={`otp-cell ${digit ? "is-filled" : ""} ${index === activeIndex ? "is-active" : ""}`}
            >
              {digit ? (
                <span key={`${index}-${digit}`} className="otp-digit">
                  {digit}
                </span>
              ) : index === activeIndex ? (
                <span className="otp-caret" aria-hidden="true" />
              ) : null}
            </div>
          ))}
        </div>

        <input
          ref={inputRef}
          id={name}
          name={name}
          className="absolute inset-0 z-20 h-full w-full cursor-text opacity-0"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="one-time-code"
          autoCorrect="off"
          spellCheck={false}
          dir="ltr"
          aria-label={ariaLabel}
          disabled={!interactive}
          value={value}
          onChange={(event) => onChange(filterDigits(event.target.value).slice(0, length))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </div>

      <span
        className={`otp-badge ${status === "success" ? "is-success" : ""} ${status === "error" ? "is-error" : ""}`}
        aria-hidden="true"
      >
        {status === "success" && (
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.2 4.2L19 7" />
          </svg>
        )}
        {status === "error" && (
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        )}
      </span>
    </div>
  );
}
