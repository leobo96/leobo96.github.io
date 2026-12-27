/**
 * Italian copy, keyed by the English string it replaces. `model.ts` types its
 * translator against these keys, so a string without Italian fails typecheck (and reads in English at run time).
 * Approved copy (26 Dec 2026), as the Italian boards draw it; the last block
 * has no board and is new. Tagline, About and toolkit lede reworded 27 Dec 2026.
 */
export const IT = {
  About: "Chi sono",
  Toolkit: "Toolkit",
  Projects: "Progetti",
  Notes: "Note",
  Reading: "Letture",
  Stack: "Stack",
  Home: "Home",
  Light: "Chiaro",
  Dark: "Scuro",
  Theme: "Tema",
  Menu: "Menu",
  Milan: "Milano",
  "notes, late": "appunti, dopo",
  "Product work in fintech at Plannix; Cinema Milano oggi on the side.":
    "Lavoro sul prodotto nel fintech, in Plannix; a parte c'è Cinema Milano oggi.",
  "I work mostly on software architecture and developer experience, and I travel, read and take notes late.":
    "Appassionato di architettura software e developer experience; viaggio, leggo e gli appunti li prendo dopo.",
  "Psychological Science": "Scienze psicologiche",
  BSc: "laurea triennale",
  "Communication Theory and Technology":
    "Teoria e tecnologia della comunicazione",
  "MSc, Milano-Bicocca": "laurea magistrale, Milano-Bicocca",
  "Product management": "Product management",
  certificate: "certificato",
  "Domain-Driven Design made simple": "Domain-Driven Design made simple",
  "certificate · Avanscoperta": "certificato · Avanscoperta",
  "96 Toolkit is my set of agent plugins, shown here on one real feature.":
    "96 Toolkit è la mia raccolta di plugin per agenti, mostrata qui su una funzione vera.",
  "Build a feature": "Costruire una funzione",
  "At Plannix": "In Plannix",
  you: "tu",
  "Warn customers before their bank connection expires":
    "Avvisare i clienti prima che scada il collegamento con la banca",
  route: "smisto",
  "a new feature: spec and plan first":
    "funzione nuova: prima specifica e piano",
  skill: "skill",
  "backend rules: one alert per threshold, never twice":
    "regole backend: un avviso per soglia, mai due volte",
  check: "verifica",
  "an independent reviewer reads the whole branch":
    "un revisore indipendente legge tutto il branch",
  fix: "correggo",
  "findings resolved or decided, tests pass":
    "rilievi risolti o decisi, i test passano",
  report: "report",
  "merged, with what was not verified listed":
    "mergiata, con l'elenco di ciò che non è stato verificato",
  "Product Engineer · fintech. Hono and event-driven AWS backends, and the Claude Code workflow I set up.":
    "Product Engineer · fintech. Backend Hono e AWS a eventi, e il flusso di lavoro con Claude Code che ho impostato.",
  "My working method, as agent plugins.":
    "Il mio metodo di lavoro, in forma di plugin.",
  "Read the wiki": "Leggi la wiki",
  Source: "Codice",
  "Milan cinema showtimes · live": "Orari dei cinema di Milano · online",
  "Cinema Milano source": "Codice di Cinema Milano",
  "Notes I’m still writing.": "Note che sto ancora scrivendo.",
  "Consolidating Lambda into Hono at Plannix":
    "Da tante Lambda a Hono, in Plannix",
  "What customer support taught me":
    "Cosa mi ha insegnato l'assistenza clienti",
  "How I work with AI, in practice": "Come lavoro con l'AI, in pratica",
  "Track decisions, not clicks": "Tracciare le decisioni, non i click",
  "proposal, not built": "proposta, non realizzata",
  "What I reach for first, by task.": "Cosa uso per primo, per ogni lavoro.",
  Build: "Costruire",
  "The language the code here is written in.":
    "Il linguaggio in cui è scritto il codice di queste pagine.",
  "Product interfaces at Plannix and on this site.":
    "Le interfacce del prodotto in Plannix e di questo sito.",
  "My default for my own projects — this site included.":
    "La mia scelta per i progetti personali, questo sito compreso.",
  Architecture: "Architettura",
  "Domain boundaries first, events between modules, one deployable until splitting earns its keep.":
    "Prima i confini del dominio, eventi tra i moduli, un solo deploy finché dividere non conviene.",
  "Backend & infra": "Backend e infrastruttura",
  "My backend library for API routing and middleware.":
    "La mia libreria backend per routing delle API e middleware.",
  "Cloud infrastructure written as TypeScript.":
    "L'infrastruttura cloud scritta in TypeScript.",
  "Lambda, EventBridge, SQS, DynamoDB — event‑driven in production.":
    "Lambda, EventBridge, SQS, DynamoDB: a eventi, in produzione.",
  "Cache behind Cinema Milano, refreshed on a schedule.":
    "La cache di Cinema Milano, aggiornata a orari fissi.",
  "Where Cinema Milano ships, a preview per push.":
    "Dove gira Cinema Milano, con un'anteprima a ogni push.",
  "Payments & integrations": "Pagamenti e integrazioni",
  "Payments and subscriptions, through webhooks.":
    "Pagamenti e abbonamenti, tramite webhook.",
  "Open-banking connections to banks.":
    "Collegamenti open banking con le banche.",
  "Bank account data through open banking.":
    "Dati dei conti correnti via open banking.",
  "Aggregation of investment accounts.":
    "Aggregazione dei conti di investimento.",
  "Lifecycle email and automations.": "Email di ciclo di vita e automazioni.",
  "Tables the team edits without a deploy.":
    "Tabelle che il team modifica senza deploy.",
  "Call booking.": "Prenotazione delle call.",
  "Glue between tools, without code.":
    "Collega gli strumenti senza scrivere codice.",
  "Alerts and team messages.": "Avvisi e messaggi del team.",
  "Testing & tools": "Test e strumenti",
  "Fast tests close to the code.": "Test veloci, vicini al codice.",
  "Browser tests for the flows, kept few.":
    "Test nel browser sui flussi, pochi.",
  "Components in isolation, the states that matter, on record.":
    "Componenti isolati, con gli stati che contano documentati.",
  "API regression where the test diamond is widest.":
    "Regressione delle API, nel punto più largo del diamante dei test.",
  "Migrated from Biome for speed.": "Migrato da Biome per velocità.",
  "Monorepo tasks cached; CI reruns only what changed.":
    "Task del monorepo in cache; la CI riesegue solo ciò che cambia.",
  "CI runs the checks on every push.": "La CI esegue i controlli a ogni push.",
  "Product & observability": "Prodotto e osservabilità",
  "Errors from production, tracked.": "Gli errori di produzione, tracciati.",
  "A proposal, not built: events named after decisions, not clicks.":
    "Una proposta, non realizzata: eventi che prendono il nome dalle decisioni, non dai click.",
  "Customer support at Plannix; the questions feed the product.":
    "L'assistenza clienti di Plannix; le domande alimentano il prodotto.",
  "Working with AI": "Lavorare con l'AI",
  "Agents implement; I decide; tests verify.":
    "Gli agenti scrivono, io decido, i test verificano.",
  "Code, reviews and the agent plugins live here.":
    "Qui stanno il codice, le review e i plugin.",
  "Product & delivery": "Prodotto e consegna",
  "Project management — backlog, cycles, shipping.":
    "Gestione del progetto: backlog, cicli, rilasci.",
  "Objectives and key results — strategy into execution.":
    "Obiettivi e risultati chiave: dalla strategia all'esecuzione.",
  "The rest of the inventory": "Il resto dell'inventario",
  Hide: "Nascondi",
  "Testing & CI/CD": "Test e CI/CD",
  Observability: "Osservabilità",
  "Side projects": "Progetti personali",
  Frontend: "Frontend",
  Backend: "Backend",
  AI: "AI",
  "Books I like, or would hand to someone.":
    "Libri che mi sono piaciuti, o che regalerei.",
  "Conversations with David Foster Wallace": "Un antidoto contro la solitudine",
  "ed. Stephen J. Burn": "a cura di Stephen J. Burn",
  "The New York Trilogy": "Trilogia di New York",
  "Big Gods": "Grandi dei",
  Friends: "Amici",
  "The Moustache": "I baffi",
  "The Unbearable Lightness of Being": "L'insostenibile leggerezza dell'essere",
  "I Am Alive and You Are Dead": "Io sono vivo, voi siete morti",
  Refactoring: "L'arte del refactoring",
  Foundation: "Fondazione",
  "Set in Newsreader and system mono.":
    "Composto in Newsreader e mono di sistema.",
  Collapse: "Comprimi",

  // No board draws these: new copy.
  Expand: "Espandi",
  "Collapse sidebar": "Comprimi la barra laterale",
  "Expand sidebar": "Espandi la barra laterale",
  Sidebar: "Barra laterale",
  More: "Altro",
  "Show more in sidebar": "Mostra altro nella barra laterale",
  "Skip to main content": "Vai al contenuto principale",
  Sections: "Sezioni",
  Elsewhere: "Altrove",
  Profiles: "Profili",
  "Close menu": "Chiudi menu",
  Language: "Lingua",
  "Language: English": "Lingua: italiano",
  "Dark mode": "Tema scuro",
  "Show all": "Mostra tutto",
  "We use cookie-free analytics to understand page traffic.":
    "Usiamo statistiche senza cookie per capire il traffico della pagina.",
  Accept: "Accetta",
  "Product work in fintech at Plannix.":
    "Lavoro sul prodotto nel fintech, in Plannix.",
} as const;

export type Copy = keyof typeof IT;
