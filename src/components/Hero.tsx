export function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-[72px] text-left"
      aria-labelledby="home-heading"
    >
      <p
        className="inline-flex items-center gap-[8px] mb-[16px]"
        aria-hidden="true"
      >
        <span className="font-serif font-bold text-[32px]">LB</span>
        <span className="w-[40px] h-[4px] bg-vivid-once"></span>
        <span className="font-serif italic text-[14px] text-text-secondary">
          notes, late
        </span>
      </p>
      <h1
        id="home-heading"
        className="font-serif font-bold text-[clamp(44px,6vw,64px)] leading-[1.05] tracking-[-0.015em] text-text-primary mb-[8px]"
      >
        Leonardo Bonaventura
      </h1>
      <p className="font-serif font-bold text-[21px] leading-[1.4] text-accent-fill mb-[12px]">
        Product Engineer, AI-first · TypeScript, React, AWS
      </p>
      <p className="font-serif italic text-[clamp(24px,4vw,28px)] leading-[1.3] text-text-secondary mb-[6px]">
        Full-stack product work in fintech at Plannix.
      </p>
      <p className="font-serif italic text-[clamp(24px,4vw,28px)] leading-[1.3] text-text-secondary">
        Psychology background applied to product work.
      </p>
    </section>
  );
}
