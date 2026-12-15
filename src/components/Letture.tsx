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
      className="scroll-mt-72"
      aria-labelledby="letture-heading"
    >
      <h2
        id="letture-heading"
        className="font-mono text-14 tracking-014 uppercase text-text-secondary mb-8"
      >
        <span className="section-num text-accent-primary" aria-hidden="true">
          06
        </span>
        {" — "}Letture
      </h2>
      <p className="font-serif text-body leading-165 text-text-primary mb-24">
        Books I like, or would hand to someone. No reviews, no ratings, nothing
        to click.
      </p>
      <div className="flex flex-col gap-24">
        {BOOKS_BY_AREA.map((area) => (
          <div
            key={area.area}
            className="p-20 border border-subtle rounded-card"
          >
            <h3 className="font-mono text-14 tracking-014 uppercase text-accent-fill mb-12">
              {area.area}
            </h3>
            <ul className="list-none p-0 m-0 flex flex-col gap-10">
              {area.books.map((book) => (
                <li
                  key={book.title}
                  className="font-serif text-16 leading-15 text-text-primary"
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
                      <span className="text-14 text-text-secondary">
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
