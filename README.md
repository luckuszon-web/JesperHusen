# husengruppen.dk – ny hjemmeside

Next.js-side (App Router) for Husen Gruppen: varmepumper i Ballerup og på Sjælland.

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
Den sender til `/api/lead/`, der mailer leadet via [Resend](https://resend.com). Sæt disse miljøvariabler (se `.env.example`):

- `RESEND_API_KEY`
- `LEAD_FROM_EMAIL` (afsender på et domæne, der er verificeret i Resend)
- `LEAD_TO_EMAIL` (standard: husen@husengruppen.dk)

Uden nøgle afviser formularen i produktion og beder kunden ringe, så leads ikke forsvinder i stilhed.

## Mangler fra Jesper før lancering

- [ ] Portræt af Jesper: læg det i `public/jesper.jpg` og sæt `hasPhoto = true` i `components/Sections.tsx`
- [ ] Godkend teksten og citatet i "Mød Jesper" (`MeetJesper` i `components/Sections.tsx`). Det er et udkast.
- [ ] Adresse: `streetAddress` i `lib/site.ts`
- [ ] Bekræft priserne. Den gamle side siger både "10.000–25.000 kr. inkl. standardinstallation" og "installation fra 3.500 kr. + moms". Er det inkl. eller ekskl. moms?
- [ ] Anmeldelser: opret/link en Google-virksomhedsprofil og indsæt rigtige anmeldelser
- [ ] Billeder fra rigtige installationer
- [ ] Resend-konto og miljøvariabler (se ovenfor)
