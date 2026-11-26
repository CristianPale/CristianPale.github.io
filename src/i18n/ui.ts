export const languages = ['it', 'en'] as const;
export type Lang = (typeof languages)[number];

export const ui = {
  it: {
    'meta.title': 'Cristian Palestrini, sviluppatore full-stack',
    'meta.description':
      'Portfolio di Cristian Palestrini: app web e mobile con Spring Boot, Angular, Ionic e modelli linguistici.',
    'nav.projects': 'Progetti',
    'nav.skills': 'Competenze',
    'nav.about': 'Chi sono',
    'nav.contact': 'Contatti',
    'nav.home': 'Home',
    'nav.skip': 'Vai al contenuto',
    'lang.switch': 'English',
    'lang.switchShort': 'EN',
    'hero.role': 'Sviluppatore full‑stack',
    'hero.subtitle':
      'Costruisco app web e mobile end-to-end: Spring Boot nel backend, Angular e Ionic nel frontend, LLM dove servono.',
    'hero.ctaProjects': 'Vedi i progetti',
    'hero.visualAlt':
      'Schermate di Duskhearth sul telefono e del sito Dopolavoro AtacCotral su desktop',
    'projects.title': 'Progetti',
    'projects.intro': 'Prodotti finiti, usati da persone vere.',
    'projects.caseStudy': 'Leggi il progetto',
    'projects.site': 'Sito',
    'projects.repo': 'Codice',
    'projects.repoPrivate': 'Codice privato',
    'skills.title': 'Con cosa lavoro',
    'skills.backend': 'Backend',
    'skills.frontend': 'Frontend e mobile',
    'skills.ai': 'AI',
    'skills.infra': 'Infrastruttura',
    'about.title': 'Chi sono',
    'contact.title': 'Contatti',
    'contact.text': 'Cerco un ruolo da sviluppatore full-stack. Il modo più rapido per raggiungermi:',
    'contact.email': 'Email',
    'contact.cv': 'Scarica il CV',
    'case.back': 'Tutti i progetti',
    'case.built': 'Cosa ho costruito',
    'case.decisions': 'Scelte tecniche',
    'case.stack': 'Stack',
    'case.status': 'Stato',
    'case.year': 'Anno',
    'case.links': 'Link',
    'case.gallery': 'Schermate',
    'case.next': 'Progetto successivo',
    'footer.source': 'Codice di questo sito',
    'notFound.title': 'Pagina non trovata',
    'notFound.text': 'Questo indirizzo non esiste. Forse cercavi uno dei progetti.',
    'notFound.home': 'Torna alla home',
  },
  en: {
    'meta.title': 'Cristian Palestrini, full-stack developer',
    'meta.description':
      'Portfolio of Cristian Palestrini: web and mobile apps built with Spring Boot, Angular, Ionic and language models.',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.home': 'Home',
    'nav.skip': 'Skip to content',
    'lang.switch': 'Italiano',
    'lang.switchShort': 'IT',
    'hero.role': 'Full‑stack developer',
    'hero.subtitle':
      'I build web and mobile apps end to end: Spring Boot on the backend, Angular and Ionic on the front, LLMs where they help.',
    'hero.ctaProjects': 'See the projects',
    'hero.visualAlt':
      'Duskhearth screens on a phone and the Dopolavoro AtacCotral website on desktop',
    'projects.title': 'Projects',
    'projects.intro': 'Finished products that real people use.',
    'projects.caseStudy': 'Read the case study',
    'projects.site': 'Website',
    'projects.repo': 'Code',
    'projects.repoPrivate': 'Private code',
    'skills.title': 'What I work with',
    'skills.backend': 'Backend',
    'skills.frontend': 'Frontend and mobile',
    'skills.ai': 'AI',
    'skills.infra': 'Infrastructure',
    'about.title': 'About',
    'contact.title': 'Contact',
    'contact.text': "I'm looking for a full-stack developer role. The quickest way to reach me:",
    'contact.email': 'Email',
    'contact.cv': 'Download the CV',
    'case.back': 'All projects',
    'case.built': 'What I built',
    'case.decisions': 'Technical decisions',
    'case.stack': 'Stack',
    'case.status': 'Status',
    'case.year': 'Year',
    'case.links': 'Links',
    'case.gallery': 'Screens',
    'case.next': 'Next project',
    'footer.source': 'Source of this site',
    'notFound.title': 'Page not found',
    'notFound.text': 'This address does not exist. You may be looking for one of the projects.',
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

export function projectUrl(lang: Lang, slug: string): string {
  return lang === 'it' ? `/progetti/${slug}/` : `/en/projects/${slug}/`;
}

// Bio and skills live here so both languages stay side by side.
// TODO: rewrite the bio in your own words before publishing.
export const about = {
  it: [
    'Sviluppo applicazioni dal database all’interfaccia. Lavoro soprattutto con Java e Spring Boot nel backend e con Angular, Ionic e Capacitor per web e mobile.',
    'Negli ultimi progetti ho messo i modelli linguistici dentro prodotti veri: un narratore per un gioco di ruolo, la generazione di schede di allenamento. Mi interessa decidere cosa lasciare al modello e cosa deve restare codice deterministico e testato.',
    'Porto i progetti fino al rilascio: build iOS e Android, server Linux, backup, monitoraggio, e documentazione per chi li usa.',
  ],
  en: [
    'I build applications from the database to the interface. I mostly work with Java and Spring Boot on the backend, and with Angular, Ionic and Capacitor for web and mobile.',
    'In my recent projects I put language models inside real products: a narrator for a role-playing game, a generator for volleyball training plans. I care about deciding what the model should do and what must stay deterministic, tested code.',
    'I take projects all the way to release: iOS and Android builds, Linux servers, backups, monitoring, and documentation for the people who use them.',
  ],
} satisfies Record<Lang, string[]>;

export const skills = [
  { key: 'skills.backend', items: ['Java', 'Spring Boot', 'PostgreSQL', 'pgvector', 'Flyway', 'SQLite', 'Node.js'] },
  { key: 'skills.frontend', items: ['TypeScript', 'Angular', 'Ionic', 'Capacitor', 'React', 'Tailwind CSS'] },
  { key: 'skills.ai', items: ['Claude API', 'Gemini API', 'RAG', 'Embeddings', 'Prompt design'] },
  { key: 'skills.infra', items: ['Linux VPS', 'Docker', 'Caddy', 'GitHub Actions', 'Cloudflare', 'Supabase'] },
] as const satisfies { key: UiKey; items: string[] }[];
