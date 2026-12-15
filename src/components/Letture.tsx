import { Typography } from "./Typography";

const BOOKS_BY_AREA: {
  area: string;
  books: { title: string; author?: string; note?: string }[];
}[] = [
  {
    area: "Narrativa",
    books: [
      {
        title: "Infinite Jest",
        author: "David Foster Wallace",
        note: "Segnaposto: aggiungi la tua riga.",
      },
    ],
  },
  {
    area: "Saggistica & Psicologia",
    books: [
      {
        title: "Oriente Occidente",
        author: "Mario Rampini",
        note: "Segnaposto: aggiungi la tua riga.",
      },
      {
        title: "La rivoluzione della compassione",
        note: "Segnaposto: aggiungi la tua riga.",
      },
    ],
  },
  {
    area: "Tech & Architettura",
    books: [
      {
        title: "Domain-Driven Design",
        author: "Eric Evans",
        note: "Segnaposto: aggiungi la tua riga.",
      },
    ],
  },
];

export function Letture() {
  return (
    <section
      id="letture"
      className="scroll-mt-[72px]"
      aria-labelledby="letture-heading"
    >
      <Typography
        preset="section"
        colorScheme="secondary"
        as="h2"
        id="letture-heading"
        className="mb-[8px]"
      >
        <span className="section-num text-accent-primary" aria-hidden="true">
          06
        </span>
        {" — "}Letture
      </Typography>
      <Typography
        preset="body"
        weight="regular"
        colorScheme="primary"
        as="p"
        className="mb-[24px]"
      >
        Books I like, or would hand to someone. No reviews, no ratings, nothing
        to click.
      </Typography>
      <div className="flex flex-col gap-[24px]">
        {BOOKS_BY_AREA.map((area) => (
          <div
            key={area.area}
            className="p-[20px] border border-border-subtle rounded-card"
          >
            <Typography
              preset="section"
              weight="bold"
              colorScheme="accent-fill"
              as="h3"
              className="mb-[12px]"
            >
              {area.area}
            </Typography>
            <ul className="list-none p-0 m-0 flex flex-col gap-[10px]">
              {area.books.map((book) => (
                <li
                  key={book.title}
                  className="leading-[1.5] text-text-primary"
                >
                  <Typography
                    size="bookTitle"
                    weight="bold"
                    colorScheme="primary"
                    as="span"
                  >
                    {book.title}
                  </Typography>
                  {book.author ? (
                    <>
                      <span className="text-text-secondary"> — </span>
                      <span className="italic text-text-secondary">
                        {book.author}
                      </span>
                    </>
                  ) : null}
                  {book.note ? (
                    <>
                      <span className="text-text-secondary"> · </span>
                      <Typography
                        size="rail"
                        weight="regular"
                        colorScheme="secondary"
                        as="span"
                        className="text-[14px]"
                      >
                        {book.note}
                      </Typography>
                    </>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
