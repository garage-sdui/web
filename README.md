# web

The Next.js app that draws pages. It talks only to its own `/api/graphql` (which adds the person's token and
forwards to the gateway) and to the sign-in service.

```
npm install
npm run dev               # needs a gateway: node ../stack/scripts/stack.mjs up
npm run build
npm run image             # builds localhost:5001/garage/web:dev and pushes it
```

- Custom components of the teams come from `@garage-teams/*` packages (see `src/team/`, made before each build).
  The website sends their names (`src/team/types.ts`) as `ctx.teamComponents`, so the server sends fallbacks for
  any it wasn't built with.
- Vercel: see `docs/vercel.md` and `vercel.json`.
- The app writes nothing to disk and takes every address from the environment.
