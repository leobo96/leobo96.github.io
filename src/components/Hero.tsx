import { Typography } from "./Typography";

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
        <Typography preset="mark" weight="bold" as="span">
          LB
        </Typography>
        <span className="w-[40px] h-[4px] bg-vivid-once"></span>
        <Typography
          size="rail"
          weight="regular"
          colorScheme="secondary"
          as="span"
          className="italic"
        >
          notes, late
        </Typography>
      </p>
      <Typography preset="hero" id="home-heading" className="mb-[8px]">
        Leonardo Bonaventura
      </Typography>
      <Typography
        preset="title"
        weight="bold"
        colorScheme="accent-fill"
        as="p"
        className="mb-[12px]"
      >
        Product Engineer, AI-first · TypeScript, React, AWS
      </Typography>
      <Typography preset="lead" as="p" className="mb-[6px]">
        Full-stack product work in fintech at Plannix.
      </Typography>
    </section>
  );
}
