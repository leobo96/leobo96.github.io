export function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-72 text-left"
      aria-labelledby="home-heading"
    >
      <p className="inline-flex items-center gap-8 mb-16" aria-hidden="true">
        <span className="font-serif font-bold text-32">LB</span>
        <span className="w-40 h-4 bg-vivid-once"></span>
        <span className="font-serif italic text-14 text-text-secondary">
          notes, late
        </span>
      </p>
      <h1
        id="home-heading"
        className="font-serif font-bold text-hero text-text-primary mb-8"
      >
        Leonardo Bonaventura
      </h1>
      <p className="font-serif font-bold text-title text-accent-fill mb-12">
        Product Engineer, AI-first · TypeScript, React, AWS
      </p>
      <p className="font-serif italic text-lead text-text-secondary mb-6">
        Full-stack product work in fintech at Plannix.
      </p>
      <p className="font-serif italic text-lead text-text-secondary">
        Psychology background applied to product work.
      </p>
    </section>
  );
}
