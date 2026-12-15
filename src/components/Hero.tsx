import { copy } from "../copy";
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
          {copy.hero.mark}
        </Typography>
        <span className="w-[40px] h-[4px] bg-vivid-once"></span>
        <Typography
          size="rail"
          weight="regular"
          colorScheme="secondary"
          as="span"
        >
          {copy.hero.markLate}
        </Typography>
      </p>
      <div className="flex flex-col gap-[6px]">
        <Typography preset="hero" id="home-heading">
          {copy.hero.name}
        </Typography>
        <Typography
          preset="title"
          weight="bold"
          colorScheme="accent-fill"
          as="p"
        >
          {copy.hero.title}
        </Typography>
        <Typography preset="lead" as="p">
          {copy.hero.lead}
        </Typography>
      </div>
    </section>
  );
}
