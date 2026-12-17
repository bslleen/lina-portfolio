/**
 * Selected projects, in display order.
 *
 * Every claim here comes from the project's own README or code. Keep it that
 * way: if a project changes, update this file from the repo, not from memory.
 */
export interface Project {
  /** Repository name, also used as the card title. */
  name: string;
  /** Optional human name shown under the title. */
  alias?: string;
  /** Catalog label shown in the card's corner, e.g. "Simulation". */
  kind: string;
  /** Year of the most recent work. */
  year: number;
  /** One sentence: what it is. */
  summary: string;
  /** Two or three bullets: what it shows. */
  points: string[];
  tags: string[];
  /** Omitted for projects whose code is private. */
  repo?: string;
  /** Only set when the live URL was checked and responds. */
  live?: { href: string; label: string };
  /** Optional media: a light still, and an animation loaded on request. */
  media?: { poster: string; posterSmall: string; animation: string; alt: string; width: number; height: number };
}

const gh = (repo: string) => `https://github.com/bslleen/${repo}`;

export const projects: Project[] = [
  {
    name: 'baggage-sim',
    kind: 'Simulation',
    year: 2026,
    summary:
      "A discrete-event simulation of an airport baggage claim, from the aircraft's arrival to the passenger walking out with their bags.",
    points: [
      'Nine what-if scenarios (staff, carts, priority bags, carousels, passport booths), each compared with the baseline over 40 paired replications and 95 % confidence intervals.',
      "Validated against queueing theory (Erlang C, Little's law), with state machines, a Petri net and a Markov chain built from the traces.",
      'Answers come with numbers: the bottleneck is unloading the aircraft, not loading the belt. Results are explored in a Streamlit dashboard and an animated replay.',
    ],
    tags: ['Python', 'SimPy', 'pandas', 'pydantic', 'Streamlit', 'pygame', 'pytest'],
    repo: gh('baggage-sim'),
    media: {
      poster: '/media/baggage-sim-poster.webp',
      posterSmall: '/media/baggage-sim-poster-480.webp',
      animation: '/media/baggage-sim.webp',
      alt: 'Replay of the simulation: bags leave the aircraft, cross the airside on carts and reach the carousel, where passengers wait.',
      width: 720,
      height: 405,
    },
  },
  {
    name: 'job-discovery',
    kind: 'Data pipeline',
    year: 2026,
    summary:
      'Point it at a careers page and it finds every job posting, scrapes it, normalizes it into fields and scores it against what you are looking for.',
    points: [
      'Crawl → scrape → normalize → score, following pagination. Reads schema.org JobPosting data first, then falls back to English and German heuristics.',
      'Rule-based scoring against saved criteria profiles, with optional AI re-ranking that only switches on with your own API key.',
      'Runs entirely locally on one SQLite file, browsed in a server-rendered Flask UI. Tests use canned HTML fixtures and never touch the network.',
    ],
    tags: ['Python', 'BeautifulSoup', 'SQLite', 'Flask', 'pytest'],
    repo: gh('job-discovery'),
  },
  {
    name: 'secure-notes-vault',
    kind: 'Backend',
    year: 2026,
    summary:
      'A REST API for private notes, written with security in mind from the first commit.',
    points: [
      'Argon2 password hashing and server-side cookie sessions that die on logout. Every note is scoped to its owner, and other people’s notes return 404.',
      'Search by title, and image attachments up to 5 MB whose type is checked from the file’s bytes, not the client’s word.',
      'Login and note-creation rate limits, an explicit CORS allow-list, and statistics for superusers only. Deployed on Render.',
    ],
    tags: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'fastapi-users', 'Render'],
    repo: gh('secure-notes-vault'),
    live: { href: 'https://secure-notes-vault-g8ip.onrender.com/docs', label: 'API docs' },
  },
  {
    name: 'tracker',
    alias: 'Chunks',
    kind: 'Web app',
    year: 2026,
    summary:
      'A self-learning tracker: each goal becomes a grid of time chunks, and studying fills the squares.',
    points: [
      'Month-end review per goal (carry over, archive or delete), sleep and spending trackers, and a year-in-review story.',
      'A demo mode on seeded in-memory data that never downloads the Firebase SDK, which is only imported when a real account needs it.',
      'Tested with Vitest, Playwright end-to-end and accessibility suites, and Firestore security-rules tests in the emulator.',
    ],
    tags: ['TypeScript', 'React', 'Vite', 'Firebase', 'Vitest', 'Playwright'],
    repo: gh('tracker'),
    live: { href: 'https://tracker-zeta-teal.vercel.app', label: 'Live demo' },
  },
  {
    name: 'bot',
    alias: 'Pierre',
    kind: 'LLM app',
    year: 2026,
    summary:
      'A dry, sharp-tongued chatbot friend who teaches you French (or English) by correcting you mid-banter.',
    points: [
      'Personality and teaching rules live in a server-side system prompt that never reaches the browser.',
      'A stateless Express backend calling the Claude API, with per-IP rate limiting, input caps and conversation history trimmed to a fixed budget.',
      'XP, streaks, a CEFR level and one-tap vocabulary saving, all computed from real chat activity. Shared with a small group of testers.',
    ],
    tags: ['React', 'Vite', 'Node.js', 'Express', 'Claude API', 'Railway'],
    repo: gh('bot'),
  },
  {
    name: 'lex',
    kind: 'Web app',
    year: 2026,
    summary:
      'A personal vocabulary library: save words and phrases with a definition, an example sentence and tags.',
    points: [
      'Fuzzy search that ignores accents and case (MiniSearch), plus filtering by tag and a word of the day.',
      'Anonymous Firebase accounts, with Firestore rules that restrict every entry to its owner, and tests for those rules.',
      'A mobile-first Next.js app, deployed on Vercel.',
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Vercel'],
    repo: gh('lex'),
    live: { href: 'https://lex-six-lilac.vercel.app', label: 'Live app' },
  },
  {
    name: 'E. Ashworth Archive',
    kind: 'Creative build',
    year: 2026,
    summary:
      'A Victorian literary archive for a writer’s work, built to feel like a library that remembers you.',
    points: [
      'A chapter-by-chapter reading experience, two themes, ambient sound and drifting dust, with page transitions in Framer Motion.',
      'A secret room behind a hidden keyboard trigger and Firebase sign-in, holding letters to the future that only open on the date they are addressed to.',
      'A full admin CMS for publishing works and chapters, backed by Firestore and Firebase Storage.',
    ],
    tags: ['React', 'Vite', 'Firebase', 'Framer Motion', 'Vercel'],
    live: { href: 'https://wp-jet-three.vercel.app', label: 'Live site' },
  },
];
