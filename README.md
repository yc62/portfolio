# Portfolio

The personal site of Yong Hwan Cho: projects with case studies, experience, resume and contact.

Built with Next.js, TypeScript, Tailwind CSS and Lenis for smooth scrolling.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run build` | Production build |
| `npm run lint` | Lint |
| `npm run typecheck` | Type check |
| `npm test` | Unit tests |

## Where things are

- `src/content/`: all the text, as typed data
- `src/components/imaging/`: the opening 3D laptop, built in code with Three.js, which plays each step of imaging on hover or tap
- `src/components/SmoothScroll.tsx`: smooth scrolling for mouse users, loaded after the page
- `src/lib/`: which case study is open, kept in the address bar
