export function PageHero({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#0c223a] text-white">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-20 -left-16 w-72 h-72 rounded-full bg-[#1a9e8f]/20 blur-3xl" />
        <div className="absolute -bottom-16 right-10 w-64 h-64 rounded-full bg-[#e85d4a]/15 blur-3xl" />
        <svg className="absolute bottom-0 left-0 w-full text-[#f7f8fa]" viewBox="0 0 1440 70" preserveAspectRatio="none" fill="currentColor">
          <path d="M0,42 C180,70 360,70 540,52 C720,34 900,10 1080,18 C1260,26 1380,54 1440,48 L1440,70 L0,70 Z" />
        </svg>
      </div>
      <div className="container-page relative pt-6 pb-14 md:pt-8 md:pb-20">
        <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-[#9fe3da] px-4 py-2 rounded-full text-sm font-semibold mb-5">
          {kicker}
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold leading-[1.3] mb-4">{title}</h1>
        <p className="text-[#c5d6e3] text-base md:text-lg leading-8 max-w-2xl">{description}</p>
      </div>
    </section>
  );
}



