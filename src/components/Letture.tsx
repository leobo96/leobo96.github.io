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
    <section id="letture" className="section" aria-labelledby="letture-heading">
      <h2 id="letture-heading" className="section-heading">
        <span className="section-num" aria-hidden="true">
          06
        </span>
        {" — "}Letture
      </h2>
      <p className="letture-intro">
        Libri che mi piacciono o che consiglio, divisi per area. Nessun link
        esterno: solo titoli, autori e una riga ciascuno.
      </p>
      <div className="letture-areas">
        {BOOKS_BY_AREA.map((area) => (
          <div key={area.area} className="letture-area">
            <h3 className="letture-area-title">{area.area}</h3>
            <ul className="letture-list">
              {area.books.map((book) => (
                <li key={book.title} className="letture-item">
                  <span className="letture-title">{book.title}</span>
                  {book.author ? (
                    <>
                      <span className="letture-separator"> — </span>
                      <span className="letture-author">{book.author}</span>
                    </>
                  ) : null}
                  {book.note ? (
                    <>
                      <span className="letture-separator"> · </span>
                      <span className="letture-note">{book.note}</span>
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
