import type { StaticImageData } from "next/image";
import degreeMajor from "@/assets/projects/degree-major.webp";
import degreeOverview from "@/assets/projects/degree-overview.webp";
import laptopApart from "@/assets/projects/laptop-apart.webp";
import laptopClosed from "@/assets/projects/laptop-closed.webp";
import ratingsHome from "@/assets/projects/ratings-home.webp";
import ratingsReviews from "@/assets/projects/ratings-reviews.webp";
import shipwreckedDay4 from "@/assets/projects/shipwrecked-day-4.webp";
import shipwreckedDay13 from "@/assets/projects/shipwrecked-day-13.webp";
import slouchDesk from "@/assets/projects/slouch-desk.webp";
import slouchGood from "@/assets/projects/slouch-good.webp";

export type Shot = { image: StaticImageData; alt: string };

export type StepList = { name: string; steps: readonly string[] };

type ProjectBase = {
  slug: string;
  title: string;
  summary: string;
  context: string;
  stack: readonly string[];
  problem: string;
  /** The path data takes through the system, in order. */
  flow: readonly { name: string; detail: string }[];
  architecture: string;
  myPart?: string;
  results: readonly string[];
};

/** Software: shown with screenshots, with its code on GitHub. */
export type SoftwareProject = ProjectBase & {
  /** "screen" shows the first picture full width and the second in the case study; the others show both. */
  staging: "phones" | "photo" | "screen" | "sequence";
  shots: readonly [Shot, Shot];
  shotNote: string;
  repo: string;
  live?: { href: string; label: string };
};

/** Operations work: no code or screenshots, so the page shows the procedure itself. */
export type ProcedureProject = ProjectBase & { staging: "steps"; procedures: readonly StepList[] };

export type Project = SoftwareProject | ProcedureProject;

export const imaging: ProcedureProject = {
  // Kept general at the owner's request: only steps any IT team would recognize, nothing about this employer's process.
  slug: "laptop-imaging",
  title: "Laptop imaging",
  summary: "Wiping and rebuilding shared laptops, so the next person gets one that’s clean and up to date",
  staging: "steps",
  procedures: [
    {
      name: "Windows",
      steps: ["Confirm it’s the right laptop", "Start it from the network", "Install a standard image", "Run every update"],
    },
    {
      name: "Mac",
      steps: ["Start in recovery mode", "Erase the disk", "Reinstall macOS", "Let setup finish"],
    },
  ],
  context: "Helpdesk work at Calvin University",
  stack: ["SCCM", "PXE boot", "Windows", "macOS"],
  problem:
    "A shared laptop comes back with someone else’s files, settings and sign-ins on it. The next person should get one that works like new.",
  flow: [
    { name: "Check", detail: "The right laptop" },
    { name: "Start", detail: "From the network or recovery" },
    { name: "Rebuild", detail: "A clean system" },
    { name: "Update", detail: "Before it’s used again" },
  ],
  architecture:
    "A Windows laptop starts from the network instead of its own disk, then gets a standard image, so every machine ends up with the same setup. A Mac starts in recovery mode, where I erase the disk and reinstall macOS. Imaging removes everything on the machine, so checking I have the right one matters most.",
  myPart: "I image both Windows and Mac laptops, and work with senior staff when something needs their access.",
  results: [
    "I’ve set up 50 to 100 Windows and Mac computers at the helpdesk.",
    "When a laptop won’t start from the network, I work through the likely causes one at a time instead of starting over.",
    "I’ve written imaging guides so other technicians can follow the same steps.",
  ],
};

/** The 3D laptop: what its screen says, and the pictures that stand in for it. */
export const imagingFilm = {
  caption: "Imaging a laptop erases the disk and puts a clean system on it. The rest of the machine stays as it was.",
  hint: "Point at a step, or tap it, to watch it happen",
  screens: {
    network: "Starting from the network",
    install: "Installing a clean system",
    update: "Installing updates",
    ready: "Ready for the next person",
  },
  first: { image: laptopClosed, alt: "A closed laptop." },
  apart: {
    image: laptopApart,
    alt: "A laptop taken apart into its display, keyboard, board and battery, and base. The orange disk is pulled out, with its data shown as rows of small blocks.",
  },
};

export const softwareProjects: readonly SoftwareProject[] = [
  {
    slug: "slouch-detector",
    title: "Slouch Detector",
    summary: "A desk sensor and live dashboard that notice when you lean in too far",
    staging: "photo",
    shots: [
      {
        image: slouchDesk,
        alt: "The sensors on a breadboard clipped to the top of a laptop, with the live dashboard and its code on the screen.",
      },
      { image: slouchGood, alt: "The dashboard in green: good posture, 60.4 cm from the sensor." },
    ],
    shotNote: "Left: the real thing, at 1:52 in the morning on March 21, 2026. Right: the dashboard with simulated readings.",
    repo: "https://github.com/yc62/Slouch_Detector",
    context: "Built with Ryan Joo at the Calvin University Hackathon, March 2026",
    stack: ["Arduino", "C++", "Python", "Flask", "WebSockets", "OpenCV"],
    problem:
      "You don’t notice yourself slouching until your back already hurts. We wanted something that sits on the desk, learns how you sit when you’re upright, and speaks up only when you’ve drifted for a while.",
    flow: [
      { name: "Sensors", detail: "Ultrasonic distance and motion" },
      { name: "Arduino", detail: "Reads sensors, drives the buzzer" },
      { name: "Python", detail: "Smooths readings and decides" },
      { name: "Dashboard", detail: "Updates over WebSockets" },
    ],
    architecture:
      "Cheap distance sensors are noisy, so a single threshold makes the alert flicker. We calibrate a personal baseline from trimmed readings, average new ones as they arrive, and need two in a row to agree. It also takes twice the distance to trigger an alert as to clear one, which stops it bouncing at the edge. The buzzer waits for a grace period you can adjust.",
    results: [
      "Won second place at the hackathon.",
      "Packaged as a single Windows program, so running it doesn’t require installing Python.",
      "Sensitivity, grace period and baseline can all be changed while it runs.",
    ],
  },
  {
    slug: "calvin-ratings",
    title: "Calvin Ratings",
    summary: "Students report how busy and loud a campus space is, so others know where to go",
    staging: "phones",
    shots: [
      {
        image: ratingsHome,
        alt: "The home screen: Hekman Library rated 4.4 and 46% busy, above a feed of the latest student ratings.",
      },
      {
        image: ratingsReviews,
        alt: "My reviews of the practice rooms, where I play guitar, and the library basement, where the gaming PCs are.",
      },
    ],
    shotNote: "Screens from my phone, with the opening status, times and some wording edited. The reviews on the right are mine.",
    repo: "https://github.com/yc62/calvin-ratings",
    context: "Team of six, software engineering course, fall 2026",
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "Supabase", "PostgreSQL"],
    problem:
      "You have an hour between classes, so you walk across campus to the library. Every table is taken, and it’s loud. The university’s website can tell you the building exists and when it opens. It can’t tell you what it’s like right now, or which floor is quiet.",
    flow: [
      { name: "Phone app", detail: "Expo and TypeScript" },
      { name: "REST API", detail: "Express, in three layers" },
      { name: "Supabase", detail: "PostgreSQL and sign-in" },
    ],
    architecture:
      "The app never talks to the database directly. Routes handle requests, services hold the rules, and a data layer can swap the real database for in-memory data in tests. Every change needs a sign-in token, and the server reads who you are from that token, so nobody can post as someone else. The spot finder reads a question for noise, crowds, opening hours and nearby buildings on the phone itself, without calling a language model.",
    myPart:
      "I opened 44 of the team’s 96 pull requests. They include accounts confirmed by an emailed code, anonymous ratings, the spot finder, building hours, and the redesign of Explore into a way to filter and compare spaces.",
    results: [
      "Tested with Calvin students, who found it fluid and familiar.",
      "Their feedback led to real fixes: the keyboard covered the login fields, spot finder results couldn’t be tapped, and the crowd slider was hard to control.",
      "808 automated tests run on every pull request.",
    ],
  },
  {
    slug: "degree-tracker",
    title: "Degree Tracker",
    summary: "Shows Calvin students what they still need to graduate, without their data leaving the browser",
    staging: "screen",
    shots: [
      { image: degreeOverview, alt: "The overview: 18 of 35 requirements satisfied and 5 more in progress, with a progress ring for the whole degree." },
      { image: degreeMajor, alt: "A computer science major with 10 of 20 requirements met, with what is left listed first." },
    ],
    shotNote: "Shown with a made-up student record, in my redesign. The live app still has the earlier look.",
    repo: "https://github.com/yc62/degree-tracker",
    live: {
      href: "https://calvin26-27-seniorproject.github.io/DegreeTracker_2.0/",
      label: "Open the app",
    },
    context: "Senior project with Isaac Hur, built on Prof. Ken Arnold’s Calvin Core Annotator",
    stack: ["JavaScript", "esbuild", "GitHub Pages"],
    problem:
      "Working out what’s left before graduation means reading a long catalog page next to a Workday report and matching the two by hand. It’s easy to miss a requirement, or to take a course that doesn’t count.",
    flow: [
      { name: "Workday export", detail: "Read on the student’s computer" },
      { name: "Requirement check", detail: "Against their entry-year catalog" },
      { name: "Results", detail: "Overview, core, major and minor" },
    ],
    architecture:
      "Student records are private, so there is no server. The page’s security policy blocks every network request, and nothing is saved. Catalog, program and schedule data are collected ahead of time and bundled in. The tool compares its own reading with Workday’s and shows where they disagree, and tests fail if it ever claims more than the catalog’s wording supports.",
    myPart:
      "I built the upload and results pages, the overview and program tabs, the first program checks, the switch that keeps grades hidden by default, and the loading and motion design.",
    results: [
      "Live, and labeled as unofficial: Workday stays the official record.",
      "Includes all 220 programs in the 2026–27 catalog data.",
      "459 unit tests, including checks of the app’s wording against the saved catalog.",
    ],
  },
  {
    slug: "shipwrecked",
    title: "Shipwrecked",
    summary: "A survival game where React, Vue and Svelte run one island each",
    staging: "sequence",
    shots: [
      { image: shipwreckedDay4, alt: "Day 4 of 20: four survivors at work and the first 9 of 140 planks on the raft." },
      { image: shipwreckedDay13, alt: "Day 13 of 20: 44 food and 132 wood stored, but only 36 planks on the raft." },
    ],
    shotNote: "The live game on day 4, then on day 13",
    repo: "https://github.com/yc62/shipwrecked",
    live: { href: "https://island-survival-wheat.vercel.app", label: "Play it" },
    context: "Solo, web development course, December 2026",
    stack: ["Astro", "React", "Vue", "Svelte", "TypeScript", "Nano Stores", "Vitest"],
    problem:
      "Three interface frameworks on one page usually means three separate worlds. I wanted them to share one live game: assign a job in the React forest, and the Svelte harbor should know at once.",
    flow: [
      { name: "Rules", detail: "Pure functions, no interface" },
      { name: "Shared store", detail: "One state for the whole page" },
      { name: "Three islands", detail: "React, Vue and Svelte" },
    ],
    architecture:
      "The game rules are plain functions, so they can be tested without a browser. One small store holds the state, and each framework subscribes to it in its own way. Astro sends static HTML and loads each framework only when it’s needed: the forest at once, the farm when you scroll to it, the harbor when the browser is idle.",
    results: [
      "Live and playable. A number in the link replays the same run.",
      "69 tests cover the rules, events and game clock, including bots that play the game to check its balance.",
      "The hardest bug: scrolling to the farm on day 12 woke it up with day 1 on screen, and its button could stay stuck. It now waits until it has loaded before reading the live game.",
    ],
  },
];

export const moreProjects = [
  {
    title: "Mario in Three.js",
    summary: "A learning project: World 1‑1 rebuilt with physics, enemies and a water shader, without a game engine",
    repo: "https://github.com/yc62/GrayBox_Super_Mario_Bros",
  },
  {
    title: "OpenGym",
    summary: "The front end of a fitness app with check-ins, streaks and crews, in React and TypeScript",
    repo: "https://github.com/yc62/opengym-app",
  },
  {
    title: "Form Wizard",
    summary: "A small TypeScript library that turns plain HTML sections into a multi-step form",
    repo: "https://github.com/yc62/form-wizard",
  },
] as const;
