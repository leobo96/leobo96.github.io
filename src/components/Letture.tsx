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
      <h2
        id="letture-heading"
        className="font-mono text-[14px] tracking-[0.14em] uppercase text-text-secondary mb-[8px]"
      >
        <span className="section-num text-accent-primary" aria-hidden="true">
          06
        </span>
        {" — "}Letture
      </h2>
      <p className="font-serif text-[clamp(18px,4vw,19px)] leading-[1.65] text-text-primary mb-[24px]">
        Books I like, or would hand to someone. No reviews, no ratings, nothing
        to click.
      </p>
      <div className="flex flex-col gap-[24px]">
        {BOOKS_BY_AREA.map((area) => (
          <div
            key={area.area}
            className="p-[20px] border border-border-subtle rounded-card"
          >
            <h3 className="font-mono text-[14px] tracking-[0.14em] uppercase text-accent-fill mb-[12px]">
              {area.area}
            </h3>
            <ul className="list-none p-0 m-0 flex flex-col gap-[10px]">
              {area.books.map((book) => (
                <li
                  key={book.title}
                  className="font-serif text-[16px] leading-[1.5] text-text-primary"
                >
                  <span className="font-bold">{book.title}</span>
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
                      <span className="text-[14px] text-text-secondary">
                        {book.note}
                      </span>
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
