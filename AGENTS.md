<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

src/
├── app/              → page principale + styles
├── components/
│   ├── layout/       → Header, Footer, Background
│   ├── sections/     → Hero, About, Skills…
│   └── ui/           → Button, Badge, Section
└── lib/site.ts       → ton contenu éditable