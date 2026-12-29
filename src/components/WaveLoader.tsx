type WaveLoaderProps = {
  variant?: "screen" | "panel";
  label?: string;
  className?: string;
};

function WaveOrb({ size }: { size: number }) {
  return (
    <span className="wave-orb" style={{ width: size, height: size }} aria-hidden="true">
      <span className="absolute inset-0 overflow-hidden rounded-full">
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,#0d3f8f,#06152f_72%)]" />
        <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
          <g className="wave-tide">
            <g className="wave-layer-back">
              <path
                d="M-240,112 Q-190,96 -140,112 T-40,112 T60,112 T160,112 T260,112 T360,112 T460,112 L460,220 L-240,220 Z"
                fill="#0d3f8f"
              />
            </g>
            <g className="wave-layer-front">
              <path
                d="M-240,124 Q-190,106 -140,124 T-40,124 T60,124 T160,124 T260,124 T360,124 T460,124 L460,220 L-240,220 Z"
                fill="#1685e8"
              />
              <path
                d="M-240,124 Q-190,106 -140,124 T-40,124 T60,124 T160,124 T260,124 T360,124 T460,124"
                fill="none"
                stroke="#ff9633"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          </g>
        </svg>
      </span>
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
        <circle cx="100" cy="100" r="98" fill="none" stroke="#1c477d" strokeWidth="2" />
        <circle
          cx="100"
          cy="100"
          r="98"
          fill="none"
          stroke="#ff7900"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="64 552"
          className="wave-orb-arc"
        />
      </svg>
    </span>
  );
}

function WaveProgress({ width }: { width: string }) {
  return (
    <span className={`h-1.5 ${width} block overflow-hidden rounded-full bg-[#0e2f66]`}>
      <span className="wave-progress block h-full w-1/3 rounded-full bg-gradient-to-l from-[#ff9633] to-[#ff7900]" />
    </span>
  );
}

export function WaveLoader({ variant = "panel", label = "در حال بارگذاری…", className = "" }: WaveLoaderProps) {
  if (variant === "screen") {
    return (
      <div
        className={`loader-fade-in fixed inset-0 z-[300] flex flex-col items-center justify-center bg-[#06152f] text-white ${className}`}
        role="status"
        aria-live="polite"
      >
        <span className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <span
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(115deg, transparent 0px, transparent 80px, rgba(54,169,255,0.05) 80px, rgba(54,169,255,0.05) 170px, transparent 170px, transparent 240px, rgba(22,133,232,0.07) 240px, rgba(22,133,232,0.07) 360px)",
            }}
          />
          <span className="absolute -top-24 -left-24 w-[360px] h-[360px] rounded-full bg-[#1685e8]/20 blur-3xl" />
          <span className="absolute -bottom-20 -right-16 w-[320px] h-[320px] rounded-full bg-[#ff7900]/15 blur-3xl" />
        </span>

        <WaveOrb size={132} />

        <div className="relative mt-7 text-center">
          <div className="text-[1.65rem] font-extrabold leading-none">سونامی</div>
          <div className="mt-2.5 text-[10px] font-semibold tracking-[0.38em] text-[#36a9ff]">TAEKWONDO CLUB</div>
        </div>

        <div className="relative mt-8 flex flex-col items-center gap-3">
          <WaveProgress width="w-48" />
          <span className="text-xs font-semibold text-[#9fb4d4]">{label}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`card flex flex-col items-center justify-center gap-5 p-10 text-center ${className}`} role="status" aria-live="polite">
      <WaveOrb size={76} />
      <span className="text-sm font-semibold text-[#c5d2e5]">{label}</span>
      <WaveProgress width="w-36" />
    </div>
  );
}
