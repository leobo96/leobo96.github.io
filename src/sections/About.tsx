import { Box, Grid } from "../components/layout/index";
import { Section } from "../components/Section";
import { Typography } from "../components/Typography";
import { useContent } from "../hooks/useContent";

/**
 * About: short identity card, portrait as marginal plate. Contact
 * routes are not repeated here — rail (Elsewhere) and footer carry
 * them (adversarial review 12 Dec 2026).
 */
export function About() {
  const { ABOUT } = useContent();
  return (
    <Section
      id="about"
      heading="About"
      layout={{
        scrollMt: { base: 16, "max-rail": 24, "max-phone": 40 },
        py: { base: 64, "max-phone": 48 },
      }}
    >
      {(heading) => (
        <Grid
          columns={{
            base: "about",
            "rail-compact": "about-compact",
            "max-phone": "fill",
          }}
          areas={{ base: "about", "max-phone": "about-phone" }}
          align={{ base: "center", "max-phone": "start" }}
          gapX={{ base: 44, "rail-compact": 32 }}
          gapY={{ "max-phone": 20 }}
          pb={{ "max-phone": 0 }}
        >
          <Box
            display={{ "max-phone": "contents" }}
            area={{ base: "copy", "max-phone:heading-inside": "heading" }}
            mb={{ "max-phone:heading-inside": 0 }}
          >
            {heading}
            <Box pt={{ "max-phone": 0 }} area={{ "max-phone": "copy" }}>
              {ABOUT.paragraphs.map((paragraph) => (
                <Typography
                  as="p"
                  preset="flow"
                  mb={{ base: 16, last: 0 }}
                  maxW="measure"
                  key={paragraph.slice(0, 24)}
                >
                  <Typography preset="body" as="span">
                    {paragraph}
                  </Typography>
                </Typography>
              ))}
            </Box>
          </Box>
          <Box
            as="figure"
            position="relative"
            m={0}
            w={{ base: "portrait-fit", "max-phone": "portrait-fit-phone" }}
            justifySelf="start"
            area="portrait"
          >
            <Box
              as="span"
              position="relative"
              display="block"
              className="aspect-portrait overflow-hidden rounded-4 border border-border-portrait"
            >
              <Box
                as="img"
                src="/leonardo.jpg"
                display="block"
                h="auto"
                w="full"
                className="aspect-portrait object-contain dark:filter-portrait-dark"
                alt="Leonardo Bonaventura"
                width={480}
                height={640}
                fetchPriority="high"
              />
            </Box>
          </Box>
        </Grid>
      )}
    </Section>
  );
}
