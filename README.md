# husengruppen.dk – ny hjemmeside

Next.js-side (App Router) for Husen Gruppen: varmepumper på hele Sjælland.

## Kør lokalt

```bash
npm install
npm run dev
```

## Struktur

| Side | URL |
| --- | --- |
| Forside (lang landingsside) | `/` |
| Varmepumper | `/varmepumper/` |
| Luft/luft | `/varmepumper/luft-luft/` |
| Luft/vand | `/varmepumper/luft-vand/` |
| Service & rensning | `/service-og-rensning/` |
| Erhverv (skoler, institutioner, kontor, erhverv) | `/erhverv/` |
| Om Husen Gruppen | `/om-husen-gruppen/` |
| FAQ | `/faq/` |
| Kontakt / Få tilbud | `/kontakt/` |
| Tak-side (til konverteringsmåling) | `/tak/` |

301-redirects fra de gamle URL'er står i `next.config.mjs`.
Indhold: kontaktdata, priser og byer i `lib/site.ts`, FAQ i `lib/faq.ts`.

## Tilbudsformularen

Formularen (`components/LeadForm.tsx`) har 4 trin: privat/erhverv → type → størrelse og postnummer → navn og telefon.
Den sender direkte til [Formspree](https://formspree.io), så siden har ingen backend og kan hostes helt statisk.

Opsætning: opret en formular i Formspree og indsæt ID'et (den sidste del af `https://formspree.io/f/XXXXXXXX`)
som `NEXT_PUBLIC_FORMSPREE_ID` ved build. Til GitHub Pages-previewet sættes det som repository-variablen
`FORMSPREE_ID` (Settings → Secrets and variables → Actions → Variables). Uden ID beder formularen kunden ringe.

## Boligtjek (adresse + BBR)

`/boligtjek/` og sektionen på forsiden giver en personlig anbefaling (`lib/boligtjek.ts`).

- **Adressesøgning:** Adressevælgeren (`https://adressevaelger.dk/husnumre/soeg`), som erstatter DAWA.
  Bruger Klimadatastyrelsens anbefalede token `adressevaelger123`. Kan overskrives med `NEXT_PUBLIC_ADRESSEVAELGER_TOKEN`.
- **Boligdata:** BBR fra Datafordeleren (`https://graphql.datafordeler.dk/BBR/v3`) via `lib/bbr.ts`.
  Kræver en API-nøgle i `NEXT_PUBLIC_DATAFORDELER_API_KEY`. Til GitHub Pages: tilføj den som secret
  `DATAFORDELER_API_KEY` (Settings → Secrets and variables → Actions). Uden nøgle virker adressesøgningen,
  men felterne udfyldes ikke automatisk.
- Nøglen ligger synligt i browser-koden (BBR-data er offentlige). Flyttes siden til en host med
  serverfunktioner, bør kaldet gå gennem en server.
- BBR-forespørgslen er skrevet ud fra Datafordelerens dokumentation, men er ikke testet med en rigtig nøgle endnu.
  Tjek feltnavnene mod skemaet (`/BBR/v3/schema?apiKey=…`), når nøglen er klar.
- Antagelser (varmebehov pr. m², priser pr. kWh, besparelse i %) står samlet øverst i `lib/boligtjek.ts`
  og bør gennemgås af Jesper.

## Preview

Hvert push bygger en statisk version til https://luckuszon-web.github.io/JesperHusen/ (`.github/workflows/pages.yml`).
301-redirects fra de gamle URL'er (`next.config.mjs`) virker kun, når siden kører på en Next.js-host som Vercel, ikke på GitHub Pages.

## Mangler fra Jesper før lancering

- [ ] Portræt af Jesper: læg det i `public/jesper.jpg` og sæt `hasPhoto = true` i `components/Sections.tsx`
- [ ] Godkend teksten og citatet i "Mød Jesper" (`MeetJesper` i `components/Sections.tsx`). Det er et udkast.
- [ ] Adresse: `streetAddress` i `lib/site.ts`
- [ ] Bekræft priserne. Den gamle side siger både "10.000–25.000 kr. inkl. standardinstallation" og "installation fra 3.500 kr. + moms". Er det inkl. eller ekskl. moms?
- [ ] Anmeldelser: opret/link en Google-virksomhedsprofil og indsæt rigtige anmeldelser
- [ ] Billeder fra rigtige installationer
- [ ] Formspree-formular og ID (se ovenfor)
