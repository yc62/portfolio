# Portfolio

The personal site of Yong Hwan Cho: projects with case studies, experience, resume and contact.

Built with Next.js, TypeScript, Tailwind CSS, Three.js (a custom GLSL shader), GSAP and Lenis.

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
- `src/components/shader/`: the background, and the still image used on phones and with reduced motion
- `src/components/motion/`: scrolling and scripted animation, loaded after the page
- `src/lib/`: how the site picks what a device can handle

