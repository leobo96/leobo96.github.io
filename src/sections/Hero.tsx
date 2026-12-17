import { Box, Stack } from "../components/layout/index";
import { SignatureRule } from "../components/SignatureRule";
import { Typography } from "../components/Typography";
import { useContent } from "../hooks/useContent";

/**
 * Home frontispiece: LB signature (mark, magenta rule, "notes, late")
 * over the name at ≤1024px, where the rail is absent; on desktop the
 * sticky rail carries the signature as running head and the hero copy
 * steps aside — one signature per screen (review-cento N-01). Then the
 * exact job title as subtitle under the name, in two nowrap segments
 * joined by a middot span that drops when they stack on a phone
 * (review87), and one line.
 */
export function Hero() {
  const { HOME, SIGNATURE } = useContent();
  return (
    <Box
      as="section"
      id="home"
      scrollMt={{ base: 8, "max-rail": 16, "max-phone": 40 }}
      pt={{ base: 72, "max-rail": 48 }}
      pb={{ base: 56, "max-rail": 44 }}
      py={{ "max-phone": 40 }}
      className="border-0 *:not-data-draw:animate-hero-rise child-2:animation-delay-step-1 child-3:animation-delay-step-2 child-4:animation-delay-step-3 child-5:animation-delay-step-4 motion-reduce:*:animate-none print:*:animate-none"
      aria-labelledby="home-heading"
    >
      <Stack
        as="span"
        align="start"
        mb={{ base: 24, "max-phone": 16 }}
        display={{ rail: "none", print: "flex" }}
        aria-hidden="true"
      >
        <Typography preset="signatureMark" as="span">
          {SIGNATURE.mark}
        </Typography>
      </Stack>
      <SignatureRule data-draw />
      <Typography
        preset="signatureNoteBlock"
        as="span"
        mt={4}
        aria-hidden="true"
      >
        <Typography preset="signatureNote" as="span">
          {SIGNATURE.note}
        </Typography>
      </Typography>
      <Typography preset="name" as="h1" id="home-heading">
        {HOME.name}
      </Typography>
      <Typography preset="jobTitleBlock" as="p" mt={16}>
        <span>
          {HOME.titleSegments.map((segment, i) => (
            <span key={segment}>
              {i > 0 ? (
                <Typography
                  as="span"
                  preset="flow"
                  display={{ "hero-stacked": "none" }}
                >
                  {" · "}
                </Typography>
              ) : null}
              <Typography
                preset="jobTitleSegment"
                as="span"
                display={{ "hero-stacked": "block" }}
              >
                <Typography preset="jobTitle" as="span">
                  {segment}
                </Typography>
              </Typography>
            </span>
          ))}
        </span>
      </Typography>
      {HOME.lines.map((line) => (
        <Typography
          key={line}
          preset="heroLineBlock"
          as="p"
          mt={16}
          maxW="measure-narrow"
        >
          <Typography preset="heroLine" as="span">
            {line}
          </Typography>
        </Typography>
      ))}
    </Box>
  );
}
