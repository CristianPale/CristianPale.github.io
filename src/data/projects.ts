import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';

import dhSite from '../assets/projects/duskhearth/site.png';
import dhStoryIt from '../assets/projects/duskhearth/story-it.webp';
import dhStoryEn from '../assets/projects/duskhearth/story-en.webp';
import dhCombatIt from '../assets/projects/duskhearth/combat-it.webp';
import dhCombatEn from '../assets/projects/duskhearth/combat-en.webp';
import dhRollsIt from '../assets/projects/duskhearth/rolls-it.webp';
import dhRollsEn from '../assets/projects/duskhearth/rolls-en.webp';
import dhCharacterIt from '../assets/projects/duskhearth/character-it.webp';
import dhCharacterEn from '../assets/projects/duskhearth/character-en.webp';
import rlCover from '../assets/projects/ringlife/cover.png';
import rlToday from '../assets/projects/ringlife/today-it.webp';
import rlSettings from '../assets/projects/ringlife/settings-it.webp';
import dlHome from '../assets/projects/dopolavoro/home.png';
import dlStandings from '../assets/projects/dopolavoro/classifica.png';
import dlHomeMobile from '../assets/projects/dopolavoro/home-mobile.png';

export interface Shot {
  src: ImageMetadata;
  alt: string;
  /** 'phone' = tall portrait screenshot, 'wide' = desktop screenshot or banner. */
  kind: 'phone' | 'wide';
}

export interface ProjectText {
  tagline: string;
  /** One line under the project's film can in the booth rack. */
  line: string;
  /** What kind of object this is (app, website...), shown in italic beside the reel title. */
  medium: string;
  summary: string;
  status: string;
  built: string[];
  decisions: { title: string; body: string }[];
  /** Cover shown on the home page and at the top of the case study. */
  cover?: Shot;
  gallery: Shot[];
}

export interface Project {
  slug: string;
  name: string;
  /**
   * false = the project is ready in the data but not published:
   * no reel on the home page and no case study page.
   */
  visible: boolean;
  year: string;
  stack: string[];
  siteUrl?: string;
  /** Store pages, shown as links in the projectionist's sheet when present. */
  appStoreUrl?: string;
  playStoreUrl?: string;
  repoUrl?: string;
  /** true when the product is released and in use (green status lamp); false while it is not out yet (red). */
  live: boolean;
  /** Shows a "private code" note when the repository is not public. */
  repoPrivate?: boolean;
  text: Record<Lang, ProjectText>;
}

export const projects: Project[] = [
  {
    slug: 'duskhearth',
    name: 'Duskhearth',
    visible: true,
    live: true,
    year: '2026',
    stack: [
      'Java 21',
      'Spring Boot 4',
      'PostgreSQL 16',
      'pgvector',
      'Flyway',
      'Firebase Auth',
      'Angular 20',
      'Ionic 8',
      'Capacitor 8',
      'Claude API',
      'Voyage AI',
      'Docker',
      'Caddy',
      'GitHub Actions',
    ],
    siteUrl: 'https://duskhearth.app',
    appStoreUrl: 'https://apps.apple.com/app/apple-store/id6809811734?pt=128882198&ct=portfolio&mt=8',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.duskhearth.app&referrer=utm_source%3Dportfolio%26utm_medium%3Dreferral%26utm_campaign%3Dlancio_dic26',
    repoPrivate: true,
    text: {
      it: {
        tagline: 'Gioco di ruolo asincrono con un narratore AI, per iOS e Android.',
        line: 'Gioco di ruolo con un narratore AI, per iOS e Android',
        medium: 'App iOS e Android',
        summary:
          'Ogni giocatore scrive la sua mossa quando ha tempo. Quando tutto il gruppo ha agito, un narratore AI racconta cosa succede. Le campagne vanno avanti al ritmo del gruppo, senza serate da organizzare.',
        status: 'Su App Store e Google Play',
        built: [
          'Un motore di regole deterministico nel backend: il modello interpreta l’azione e racconta l’esito, mentre prove, danni, cure, bottino e negozi li calcola il codice.',
          'Una memoria narrativa su cinque livelli: tabelle per personaggi, luoghi e fazioni, più fatti e riassunti indicizzati con pgvector e recuperati con un ranking che combina similarità, entità citate e recenza.',
          'Il combattimento in tempo reale: iniziativa per gruppi di nemici, condizioni, incantesimi da catalogo, tiri salvezza contro la morte tirati dal giocatore.',
          'La creazione del personaggio guidata, con validazione del background e generazione dell’aspetto tramite AI.',
          'Il monitoraggio dei costi LLM: ogni chiamata registrata con token e costo, circuit breaker a tre soglie e avvisi su Telegram.',
          'Due lingue allo stesso tavolo: ogni giocatore legge la storia in italiano o in inglese, con le traduzioni in cache.',
          'Un inventario che conta: peso e carico in base alla Forza, zaini e borse con una capienza, torce, razioni e pergamene che si consumano quando le usi, anche solo raccontandolo.',
        ],
        decisions: [
          {
            title: 'Il modello non tira i dadi',
            body: 'Nelle prime versioni il narratore inventava il risultato del d20 e l’esito nello stesso turno. Ora il turno si ferma quando serve un tiro: il giocatore tira, il server genera il numero, e una seconda passata del narratore racconta l’esito reale.',
          },
          {
            title: 'Una coda durevole su Postgres',
            body: 'L’elaborazione dei turni partiva da callback dopo il commit, e in un caso le scritture finivano in rollback senza errori visibili. L’ho sostituita con una coda persistita su Postgres: un turno non si perde se il server si riavvia.',
          },
          {
            title: 'Infrastruttura piccola e completa',
            body: 'Un VPS Hetzner con Caddy per il TLS, Postgres in Docker, backup notturni con copia fuori sede, crash reporting self-hosted e build native lanciate a mano da GitHub Actions.',
          },
        ],
        cover: { src: dhSite, alt: 'Home page del sito duskhearth.app', kind: 'wide' },
        gallery: [
          { src: dhStoryIt, alt: 'La Storia: la narrazione dell’ultimo turno e il riquadro per scrivere l’azione', kind: 'phone' },
          { src: dhCombatIt, alt: 'Un turno di combattimento: ordine di iniziativa, eroi e nemici', kind: 'phone' },
          { src: dhRollsIt, alt: 'Il risultato di una prova di Atletica: 17 più 5 fa 22, successo', kind: 'phone' },
          { src: dhCharacterIt, alt: 'La scheda del personaggio con punti ferita, classe armatura e caratteristiche', kind: 'phone' },
        ],
      },
      en: {
        tagline: 'Asynchronous role-playing game with an AI narrator, for iOS and Android.',
        line: 'Role-playing game with an AI narrator, for iOS and Android',
        medium: 'iOS and Android app',
        summary:
          'Each player writes their move when they have time. Once the whole party has acted, an AI narrator tells what happens. Campaigns move at the group’s pace, with no game nights to schedule.',
        status: 'On the App Store and Google Play',
        built: [
          'A deterministic rules engine in the backend: the model reads the action and narrates the outcome, while checks, damage, healing, loot and shops are computed in code.',
          'A five-layer narrative memory: tables for characters, places and factions, plus facts and summaries indexed with pgvector and retrieved with a ranking that mixes similarity, mentioned entities and recency.',
          'Real-time combat: group initiative, conditions, spells from a catalog, death saving throws rolled by the player.',
          'Guided character creation, with AI validation of the background and AI-generated appearance.',
          'LLM cost monitoring: every call logged with tokens and cost, a three-threshold circuit breaker and Telegram alerts.',
          'Two languages at one table: each player reads the story in Italian or English, with cached translations.',
          'An inventory that matters: weight and encumbrance based on Strength, backpacks and pouches with a capacity, and torches, rations and scrolls that run out when you use them, even if you only narrate it.',
        ],
        decisions: [
          {
            title: 'The model does not roll the dice',
            body: 'Early on, the narrator made up the d20 result and the outcome in the same turn. Now the turn pauses when a roll is needed: the player rolls, the server generates the number, and a second narrator pass tells the real outcome.',
          },
          {
            title: 'A durable queue on Postgres',
            body: 'Turn processing used to start from after-commit callbacks, and in one case the writes were rolled back with no visible error. I replaced it with a queue persisted in Postgres, so a turn survives a server restart.',
          },
          {
            title: 'Small but complete infrastructure',
            body: 'A Hetzner VPS with Caddy for TLS, Postgres in Docker, nightly backups with an off-site copy, self-hosted crash reporting, and native builds triggered by hand from GitHub Actions.',
          },
        ],
        cover: { src: dhSite, alt: 'Home page of the duskhearth.app website', kind: 'wide' },
        gallery: [
          { src: dhStoryEn, alt: 'The Story: the narration of the last turn and the box to write your action', kind: 'phone' },
          { src: dhCombatEn, alt: 'A combat turn: initiative order, heroes and enemies', kind: 'phone' },
          { src: dhRollsEn, alt: 'The result of an Athletics check: 17 plus 5 makes 22, a success', kind: 'phone' },
          { src: dhCharacterEn, alt: 'The character sheet with hit points, armour class and ability scores', kind: 'phone' },
        ],
      },
    },
  },
  {
    slug: 'ringlife',
    name: 'RingLife',
    visible: true,
    live: true,
    year: '2026',
    stack: [
      'Java 25',
      'Spring Boot',
      'SQLite',
      'Flyway',
      'Angular',
      'Ionic',
      'Capacitor',
      'Bluetooth LE',
      'MQTT',
      'Home Assistant',
      'Docker',
      'GitHub Actions',
    ],
    repoUrl: 'https://github.com/CristianPale/ringlife',
    text: {
      it: {
        tagline: 'Dashboard della salute self-hosted per un anello smart da 30 €.',
        line: 'Dashboard della salute self-hosted per un anello smart',
        medium: 'App e server per Home Assistant',
        summary:
          'Un’app legge l’anello Colmi R09 via Bluetooth e manda i dati a un server che gira come app di Home Assistant. Nessun cloud: i dati sulla salute restano in casa.',
        status: 'Open source, Apache 2.0',
        built: [
          'Il protocollo Bluetooth dell’anello, ricostruito dal traffico osservato e documentato nel repository.',
          'I punteggi giornalieri di recupero, sonno, movimento e stress, calcolati rispetto alla media personale degli ultimi 28 giorni, con formule versionate.',
          'Avvisi con regole integrate e personalizzate, e notifiche push cifrate end-to-end.',
          'Una coda sul telefono: se il server è spento, i dati aspettano e non si perde niente.',
          'I sensori per Home Assistant via MQTT discovery, da usare nelle automazioni.',
        ],
        decisions: [
          {
            title: 'Il telefono è l’unico client Bluetooth',
            body: 'L’app imposta l’orologio dell’anello, legge lo storico e si disconnette. Il server non parla mai con l’anello: riceve i dati via HTTPS, anche fuori casa tramite Tailscale, senza porte aperte su internet.',
          },
          {
            title: 'Gestito come un progetto open source',
            body: 'Licenza, CHANGELOG, guida per i contributi, policy di sicurezza, test solo con dati sintetici e release automatiche dell’app per Home Assistant.',
          },
        ],
        cover: { src: rlCover, alt: 'Logo di RingLife', kind: 'wide' },
        gallery: [
          { src: rlToday, alt: 'Schermata Oggi: il recupero su 100 dentro il quadrante delle 24 ore, con sonno e caffeina', kind: 'phone' },
          { src: rlSettings, alt: 'Impostazioni: l’anello collegato, firmware, batteria e le sezioni dell’app', kind: 'phone' },
        ],
      },
      en: {
        tagline: 'Self-hosted health dashboard for a 30 € smart ring.',
        line: 'Self-hosted health dashboard for a smart ring',
        medium: 'App and Home Assistant server',
        summary:
          'An app reads the Colmi R09 ring over Bluetooth and sends the data to a server that runs as a Home Assistant app. No cloud: health data stays at home.',
        status: 'Open source, Apache 2.0',
        built: [
          'The ring’s Bluetooth protocol, reconstructed from observed traffic and documented in the repository.',
          'Daily recovery, sleep, movement and stress scores, computed against your own 28-day average, with versioned formulas.',
          'Alerts with built-in and custom rules, and end-to-end encrypted push notifications.',
          'A queue on the phone: if the server is off, the data waits and nothing is lost.',
          'Home Assistant sensors through MQTT discovery, ready for automations.',
        ],
        decisions: [
          {
            title: 'The phone is the only Bluetooth client',
            body: 'The app sets the ring’s clock, reads the history and disconnects. The server never talks to the ring: it receives data over HTTPS, also away from home through Tailscale, with no port open to the internet.',
          },
          {
            title: 'Run as an open source project',
            body: 'License, CHANGELOG, contribution guide, security policy, tests with synthetic data only, and automated releases of the Home Assistant app.',
          },
        ],
        cover: { src: rlCover, alt: 'RingLife logo', kind: 'wide' },
        gallery: [
          { src: rlToday, alt: 'Today screen (Italian interface): recovery out of 100 inside the 24-hour dial, with sleep and caffeine', kind: 'phone' },
          { src: rlSettings, alt: 'Settings (Italian interface): the connected ring, firmware, battery and the app sections', kind: 'phone' },
        ],
      },
    },
  },
  {
    slug: 'dopolavoro-ataccotral',
    name: 'Dopolavoro AtacCotral',
    visible: true,
    live: true,
    year: '2026',
    stack: ['Angular 22', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Cloudflare', 'Vitest', 'GitHub Actions'],
    siteUrl: 'https://dopolavoro-ataccotral.cristian-palestrini.workers.dev/',
    repoPrivate: true,
    text: {
      it: {
        tagline: 'Il sito del campionato amatoriale di calcio a 8 Dopolavoro AtacCotral.',
        line: 'Sito di un campionato amatoriale di calcio a 8',
        medium: 'Sito web',
        summary:
          'Classifica, calendario, marcatori e fase finale per sei squadre, con un’area admin per inserire risultati ed eventi. Costo di gestione: zero.',
        status: 'Online, stagione 2026/27',
        built: [
          'Una classifica sempre calcolata dai fatti: il database salva partite ed eventi, mai punti o gol aggregati.',
          'Criteri a pari punti configurabili, con la classifica avulsa degli scontri diretti e un riquadro che spiega perché una squadra sta davanti a un’altra.',
          'La fase finale: semifinali generate dalla classifica, supplementari e rigori.',
          'Un’area admin per chi non è del mestiere: inserimento rapido dei risultati da tastiera e una guida integrata.',
          'Una logica di dominio in TypeScript puro, senza dipendenze da Angular, coperta da test unitari.',
        ],
        decisions: [
          {
            title: 'Nessun server da pagare',
            body: 'Angular statico su Cloudflare, Supabase nel piano gratuito per database, login e file. La sicurezza sta nelle policy Row Level Security: lettura pubblica, scrittura solo per gli admin.',
          },
          {
            title: 'Il database non va in pausa',
            body: 'Il piano gratuito sospende il progetto dopo sette giorni senza richieste, e il campionato si ferma tre settimane a Natale. Un job schedulato su GitHub Actions lo tiene attivo.',
          },
        ],
        cover: { src: dlHome, alt: 'Home page del sito con la prossima giornata e la classifica', kind: 'wide' },
        gallery: [
          { src: dlStandings, alt: 'Pagina della classifica completa', kind: 'wide' },
          { src: dlHomeMobile, alt: 'Home page su telefono', kind: 'phone' },
        ],
      },
      en: {
        tagline: 'The website of the Dopolavoro AtacCotral amateur 8-a-side football league.',
        line: 'Website of an amateur 8-a-side football league',
        medium: 'Website',
        summary:
          'Standings, fixtures, top scorers and playoffs for six teams, with an admin area to enter results and match events. Running cost: zero.',
        status: 'Live, 2026/27 season',
        built: [
          'Standings always computed from facts: the database stores matches and events, never aggregated points or goals.',
          'Configurable tie-breakers, including a head-to-head mini table and a box that explains why one team ranks above another.',
          'Playoffs: semi-finals generated from the standings, extra time and penalties.',
          'An admin area for non-technical people: fast keyboard entry of results and a built-in guide.',
          'Domain logic in plain TypeScript, with no Angular dependency, covered by unit tests.',
        ],
        decisions: [
          {
            title: 'No server to pay for',
            body: 'Static Angular on Cloudflare, Supabase on the free plan for database, login and files. Security lives in Row Level Security policies: public reads, admin-only writes.',
          },
          {
            title: 'The database never sleeps',
            body: 'The free plan pauses a project after seven days without requests, and the league stops for three weeks at Christmas. A scheduled GitHub Actions job keeps it awake.',
          },
        ],
        cover: { src: dlHome, alt: 'Home page with the next matchday and the standings', kind: 'wide' },
        gallery: [
          { src: dlStandings, alt: 'Full standings page', kind: 'wide' },
          { src: dlHomeMobile, alt: 'Home page on a phone', kind: 'phone' },
        ],
      },
    },
  },
  {
    // Ready but hidden until the repository goes open source (see coachboard-open-source.md).
    // To publish: set visible to true, add repoUrl, add screenshots in src/assets/projects/coachboard/.
    slug: 'coachboard',
    name: 'CoachBoard',
    visible: false,
    live: true,
    year: '2026',
    stack: ['TypeScript', 'Node.js', 'Express', 'React', 'Tailwind CSS', 'Vite', 'Gemini API', 'Claude API', 'docxtemplater'],
    text: {
      it: {
        tagline: 'Generatore di schede di allenamento di pallavolo.',
        line: 'Schede di allenamento di pallavolo generate con un LLM',
        medium: 'Web app locale',
        summary:
          'Una web app locale che prepara le schede settimanali di una squadra. Il codice gestisce formato, vincoli, programmazione e storico; il modello inventa e descrive gli esercizi.',
        status: 'In uso da un allenatore',
        built: [
          'La scheda compilata sul template Word reale della squadra, con loghi e stili intatti, ed esportazione in PDF.',
          'Esercizi nuovi a ogni generazione: il codice confronta lo storico delle ultime settimane e respinge le copie, anche con un titolo diverso.',
          'Il calendario del campionato FIPAV letto dall’API pubblica: le partite entrano nel piano e l’allenamento di quel giorno salta da solo.',
          'Più squadre, ognuna con calendario, palestre, catalogo e piano stagionale.',
          'Un pacchetto per chi non è pratico di computer: avvio con doppio click e procedura guidata.',
        ],
        decisions: [
          {
            title: 'Le regole nel codice, la creatività al modello',
            body: 'Formato, vincoli e controllo delle ripetizioni non dipendono dal prompt. Il modello riceve l’obiettivo della settimana e pochi esempi di stile, e produce solo gli esercizi.',
          },
        ],
        gallery: [],
      },
      en: {
        tagline: 'Volleyball training plan generator.',
        line: 'Volleyball training plans generated with an LLM',
        medium: 'Local web app',
        summary:
          'A local web app that prepares a team’s weekly training sheets. Code handles format, constraints, season plan and history; the model invents and describes the drills.',
        status: 'Used by a coach',
        built: [
          'Sheets filled into the team’s real Word template, with logos and styles intact, and PDF export.',
          'New drills on every run: the code checks the last weeks of history and rejects copies, even under a different title.',
          'The FIPAV league calendar read from its public API: matches enter the plan and that day’s practice is skipped automatically.',
          'Multiple teams, each with its own calendar, gyms, catalog and season plan.',
          'A package for non-technical users: double-click start and a setup wizard.',
        ],
        decisions: [
          {
            title: 'Rules in code, creativity to the model',
            body: 'Format, constraints and repetition checks do not depend on the prompt. The model gets the week’s goal and a few style examples, and only writes the drills.',
          },
        ],
        gallery: [],
      },
    },
  },
];

export const visibleProjects = projects.filter((p) => p.visible);

/**
 * What a reel projects: the wide cover on the screen (or the first wide shot, or a phone when that is all
 * there is), plus one phone still beside the booth sheet when the screen is not already a phone.
 */
export function reelWorks(text: ProjectText): { screen?: Shot; still?: Shot } {
  const all = [text.cover, ...text.gallery].filter((s): s is Shot => Boolean(s));
  const screen = all.find((s) => s.kind === 'wide') ?? all[0];
  const still = all.find((s) => s.kind === 'phone' && s !== screen);
  return { screen, still };
}

/** Every other screenshot of the project, shown further down its case study. */
export function otherWorks(text: ProjectText): Shot[] {
  const { screen, still } = reelWorks(text);
  return [text.cover, ...text.gallery].filter((s): s is Shot => Boolean(s) && s !== screen && s !== still);
}
