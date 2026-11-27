export const languages = ['it', 'en'] as const;
export type Lang = (typeof languages)[number];

export const ui = {
  it: {
    'meta.title': 'Cristian Palestrini, sviluppatore full-stack a Roma',
    'meta.description':
      'Portfolio di Cristian Palestrini: app web e mobile con Spring Boot, Angular, Ionic e modelli linguistici.',
    'nav.projects': 'Bobine',
    'nav.skills': 'Competenze',
    'nav.about': 'Chi sono',
    'nav.contact': 'Contatti',
    'nav.home': 'Home',
    'nav.skip': 'Vai al contenuto',
    'lang.switch': 'English',
    'lang.switchShort': 'EN',
    'hero.role': 'Sviluppatore full‑stack',
    'hero.subtitle':
      'Qui trovi i miei progetti personali, con i dettagli e la descrizione di ognuno.',
    'hero.hint': 'Scegli una bobina, o scorri per proiettarle in ordine.',
    'rack.title': 'Cabina · in programma',
    'rack.count': 'bobine',
    'reel.number': 'Bobina',
    'reel.of': 'di',
    'reel.short': 'Bob.',
    'reel.enter': 'Leggi il progetto',
    'reel.change': 'Cambio bobina',
    'reel.end': 'Fine proiezione',
    'reel.stock': 'Pellicola',
    'reel.still': 'Fotogramma',
    'zoom.open': 'Ingrandisci',
    'zoom.close': 'Chiudi',
    'zoom.prev': 'Immagine precedente',
    'zoom.next': 'Immagine successiva',
    'exit.techniques': 'Competenze',
    'projects.title': 'Progetti',
    'projects.intro': 'Prodotti finiti, usati da persone vere.',
    'projects.caseStudy': 'Leggi il progetto',
    'projects.site': 'Sito online',
    'projects.repo': 'Codice su GitHub',
    'projects.repoPrivate': 'Codice privato',
    'skills.title': 'Con cosa lavoro',
    'skills.backend': 'Backend',
    'skills.frontend': 'Frontend e mobile',
    'skills.ai': 'AI',
    'skills.data': 'Database',
    'skills.infra': 'Cloud e DevOps',
    'skills.basics': 'Basi',
    'about.title': 'Chi sono',
    'about.portraitAlt': 'Ritratto di Cristian Palestrini',
    'contact.title': 'Contatti',
    'contact.email': 'Email',
    'contact.cv': 'Scarica il CV',
    'contact.location': 'Roma, Italia',
    'case.back': 'Tutte le bobine',
    'case.built': 'Cosa ho costruito',
    'case.decisions': 'Scelte tecniche',
    'case.stack': 'Stack',
    'case.status': 'Stato',
    'case.year': 'Anno',
    'case.links': 'Link',
    'case.gallery': 'Schermate',
    'case.next': 'Progetto successivo',
    'footer.source': 'Codice di questo sito',
    'notFound.title': 'Questa bobina non esiste',
    'notFound.text': 'L’indirizzo non porta da nessuna parte (errore 404). In programma ci sono queste.',
    'notFound.home': 'Torna alla home',
  },
  en: {
    'meta.title': 'Cristian Palestrini, full-stack developer in Rome',
    'meta.description':
      'Portfolio of Cristian Palestrini: web and mobile apps built with Spring Boot, Angular, Ionic and language models.',
    'nav.projects': 'Reels',
    'nav.skills': 'Skills',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.home': 'Home',
    'nav.skip': 'Skip to content',
    'lang.switch': 'Italiano',
    'lang.switchShort': 'IT',
    'hero.role': 'Full‑stack developer',
    'hero.subtitle':
      'Here are my personal projects, with the details and a description of each one.',
    'hero.hint': 'Pick a reel, or scroll to screen them in order.',
    'rack.title': 'Booth · now showing',
    'rack.count': 'reels',
    'reel.number': 'Reel',
    'reel.of': 'of',
    'reel.short': 'Reel',
    'reel.enter': 'Read the project',
    'reel.change': 'Reel change',
    'reel.end': 'End of screening',
    'reel.stock': 'Film stock',
    'reel.still': 'Still',
    'zoom.open': 'Enlarge',
    'zoom.close': 'Close',
    'zoom.prev': 'Previous image',
    'zoom.next': 'Next image',
    'exit.techniques': 'Skills',
    'projects.title': 'Projects',
    'projects.intro': 'Finished products that real people use.',
    'projects.caseStudy': 'Read the case study',
    'projects.site': 'Live site',
    'projects.repo': 'Code on GitHub',
    'projects.repoPrivate': 'Private code',
    'skills.title': 'What I work with',
    'skills.backend': 'Backend',
    'skills.frontend': 'Frontend and mobile',
    'skills.ai': 'AI',
    'skills.data': 'Databases',
    'skills.infra': 'Cloud and DevOps',
    'skills.basics': 'Basics',
    'about.title': 'About',
    'about.portraitAlt': 'Portrait of Cristian Palestrini',
    'contact.title': 'Contact',
    'contact.email': 'Email',
    'contact.cv': 'Download the CV',
    'contact.location': 'Rome, Italy',
    'case.back': 'All reels',
    'case.built': 'What I built',
    'case.decisions': 'Technical decisions',
    'case.stack': 'Stack',
    'case.status': 'Status',
    'case.year': 'Year',
    'case.links': 'Links',
    'case.gallery': 'Screens',
    'case.next': 'Next project',
    'footer.source': 'Source of this site',
    'notFound.title': 'This reel does not exist',
    'notFound.text': 'This address leads nowhere (error 404). This is what is showing.',
    'notFound.home': 'Back to the home page',
  },
} as const;

export type UiKey = keyof (typeof ui)['it'];

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key];
}

export function homeUrl(lang: Lang): string {
  return lang === 'it' ? '/' : '/en/';
}

export function anchors(lang: Lang) {
  return lang === 'it'
    ? { reels: 'bobine', about: 'chi-sono', contact: 'contatti' }
    : { reels: 'reels', about: 'about', contact: 'contact' };
}

export function projectUrl(lang: Lang, slug: string): string {
  return lang === 'it' ? `/progetti/${slug}/` : `/en/projects/${slug}/`;
}

// Bio and skills live here so both languages stay side by side.
// TODO: rewrite the bio in your own words before publishing.
export const about = {
  it: [
    'Sviluppo applicazioni dal database all’interfaccia, come sviluppatore full‑stack dal 2021.',
    'Nel lavoro sviluppo software per la gestione di missioni spaziali, con Java, Spring e Angular. Prima ho lavorato su portali aziendali con database Oracle e PostgreSQL. Nei progetti personali uso anche Ionic e Capacitor per le app mobile.',
    'Negli ultimi progetti ho messo i modelli linguistici dentro prodotti veri: un narratore per un gioco di ruolo, la generazione di schede di allenamento. Mi interessa decidere cosa lasciare al modello e cosa deve restare codice deterministico e testato.',
    'Porto i progetti fino al rilascio: build iOS e Android, server Linux, backup, monitoraggio, e documentazione per chi li usa.',
  ],
  en: [
    'I build applications from the database to the interface, as a full‑stack developer since 2021.',
    'At work I build software for managing space missions, with Java, Spring and Angular. Before that I worked on business portals with Oracle and PostgreSQL databases. In my own projects I also use Ionic and Capacitor for mobile apps.',
    'In my recent projects I put language models inside real products: a narrator for a role-playing game, a generator for volleyball training plans. I care about deciding what the model should do and what must stay deterministic, tested code.',
    'I take projects all the way to release: iOS and Android builds, Linux servers, backups, monitoring, and documentation for the people who use them.',
  ],
} satisfies Record<Lang, string[]>;

export const skills = [
  { key: 'skills.backend', items: ['Java', 'Spring Boot', 'Struts', 'Node.js'] },
  { key: 'skills.frontend', items: ['TypeScript', 'JavaScript', 'Angular', 'HTML', 'CSS', 'Tailwind CSS', 'Ionic', 'Capacitor', 'React'] },
  { key: 'skills.data', items: ['PostgreSQL', 'Oracle', 'MySQL', 'SQLite', 'pgvector', 'Flyway'] },
  { key: 'skills.ai', items: ['Claude API', 'Gemini API', 'RAG', 'Embeddings', 'Prompt design'] },
  { key: 'skills.infra', items: ['AWS', 'Linux', 'Docker', 'Git', 'GitLab CI/CD', 'GitHub Actions', 'Jenkins', 'Caddy', 'Cloudflare', 'Supabase'] },
  { key: 'skills.basics', items: ['Python', 'Pandas', 'C#', 'Oracle Cloud (OCI)'] },
] as const satisfies { key: UiKey; items: string[] }[];
