# Portfolio — Pascal Yao

Portfolio professionnel construit avec **Next.js 16**, **TypeScript**, **Tailwind CSS v4** et **Framer Motion**.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Personnalisation

Tout le contenu éditable se trouve dans `src/lib/site.ts` :

- Nom, rôle, bio, email, liens sociaux
- Compétences, projets, expériences

## Structure

```
src/
├── app/              # Pages & styles globaux
├── components/
│   ├── layout/       # Header, Footer, Background
│   ├── sections/     # Hero, About, Skills, Projects…
│   └── ui/           # Button, Badge, Section
└── lib/
    ├── site.ts       # Contenu du portfolio
    └── utils.ts      # Utilitaires CSS (cn)
```

## Déploiement

Prêt pour [Vercel](https://vercel.com) :

```bash
npm run build
```

## Prochaines étapes suggérées

- Remplacer les liens et textes placeholder dans `site.ts`
- Connecter le formulaire de contact (Resend, Formspree, API Route)
- Ajouter vos vraies images / captures de projets dans `public/`
