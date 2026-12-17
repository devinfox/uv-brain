# UVBrain website

A standalone Next.js App Router site with a short, interactive fractions question.
It uses TypeScript, Tailwind CSS, local fonts and a static export. No database,
API keys, accounts or third-party scripts are needed.

## Local development

Use Node.js 22.13 or newer and npm. From the project directory run
`npm ci` once on a new checkout, then `npm run dev`. Open
[the local site](http://127.0.0.1:3100).

## Checks and build

```sh
npm run lint
npm run typecheck
npm run build
```

Preview the static build with `python3 -m http.server 3101 --bind 127.0.0.1 --directory out`
and visit [the static preview](http://127.0.0.1:3101).
Publish only the contents of `out/`. Do not serve the repository root.

## Editing

- [Page and contact address](app/page.tsx)
- [Practice question and explanations](components/FractionQuestion.tsx)
- [Metadata, indexing preferences and local fonts](app/layout.tsx)
- [Design guide](docs/brand.md) and [styles](app/globals.css)

The contact link opens the visitor's email client. Verify the receiving mailbox
before going live. The sample keeps the answer in memory only. No analytics
are configured. Review hosting logs and privacy disclosures before publishing.
The noindex directive requests omission from searches. It provides no access control.
