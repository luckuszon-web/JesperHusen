export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

export const faqGroups: FaqGroup[] = [
  {
    id: 'priser',
    title: 'Priser og økonomi',
    items: [
      {
        q: 'Hvad koster en varmepumpe?',
        a: 'En luft/luft-varmepumpe koster typisk 10.000–25.000 kr. inkl. standardinstallation. En luft/vand-varmepumpe koster typisk 80.000–150.000 kr. inkl. installation. Prisen afhænger af boligen, anlæggets størrelse og hvor det skal placeres. Du får altid en fast pris, før vi går i gang.',
      },
      {
        q: 'Hvad koster det at få installeret en varmepumpe?',
        a: 'En standardinstallation af en luft/luft-varmepumpe koster typisk fra 3.500 kr. + moms. Lange rørføringer, særlige placeringer eller ekstra arbejde kan påvirke prisen. Det aftaler vi ved besigtigelsen, så der ikke kommer ekstraregninger bagefter.',
      },
      {
        q: 'Hvor hurtigt tjener en varmepumpe sig hjem?',
        a: 'Typisk på 3–8 år. Det afhænger af, hvad du varmer op med i dag, hvor stor boligen er, og hvor meget du bruger anlægget.',
      },
      {
        q: 'Hvor meget kan jeg spare med en varmepumpe?',
        a: 'En varmepumpe giver 3–5 gange så meget varme, som den bruger i strøm. Mange, der skifter fra olie- eller gasfyr til luft/vand, sparer 30–60 % på varmeregningen. Det svarer ofte til flere tusinde kroner om året.',
      },
      {
        q: 'Er en varmepumpe billigere end fjernvarme, gas eller olie?',
        a: 'Sammenlignet med oliefyr er en varmepumpe som regel markant billigere i drift. Det samme gælder i de fleste tilfælde for gasfyr. Om den kan betale sig i forhold til fjernvarme, afhænger af den lokale fjernvarmepris. Vi regner det gerne igennem for din bolig.',
      },
      {
        q: 'Kan jeg få tilskud til en varmepumpe?',
        a: 'Der er i perioder tilskudsordninger til udskiftning af olie- og gasfyr. Reglerne ændrer sig løbende, så spørg os, når du beder om et tilbud. Så fortæller vi, hvad der gælder lige nu.',
      },
      {
        q: 'Hvor længe holder en varmepumpe?',
        a: 'Med korrekt installation og årlig service holder en varmepumpe typisk 12–20 år. Kvalitetsanlæg til luft/vand holder ofte 15–20 år.',
      },
    ],
  },
  {
    id: 'luft-luft',
    title: 'Luft/luft-varmepumper',
    items: [
      {
        q: 'Hvad er en luft/luft-varmepumpe?',
        a: 'En luft/luft-varmepumpe henter varme fra udeluften og blæser den ind i boligen gennem en indedel på væggen. Den kan også køle om sommeren.',
      },
      {
        q: 'Kan en luft/luft-varmepumpe varme hele huset op?',
        a: 'Ofte ja, især i huse med åben planløsning. Én indedel dækker typisk 60–180 m². I større eller mere opdelte boliger kan der være brug for flere indedele.',
      },
      {
        q: 'Virker den, når det er frostvejr?',
        a: 'Ja. Moderne anlæg virker ned til omkring -20 til -25 grader afhængigt af modellen. De er bygget til nordisk klima og afrimer automatisk.',
      },
      {
        q: 'Er en luft/luft-varmepumpe god til sommerhuse?',
        a: 'Ja. Mange modeller har en frostsikringsfunktion, der holder 8–10 grader i huset, så det er frostfrit hele vinteren. Den kan styres via app.',
      },
      {
        q: 'Larmer en varmepumpe?',
        a: 'Moderne anlæg er meget stille. Vi placerer udedelen, så den hverken generer dig eller naboerne.',
      },
    ],
  },
  {
    id: 'luft-vand',
    title: 'Luft/vand-varmepumper',
    items: [
      {
        q: 'Kan en luft/vand-varmepumpe erstatte mit olie- eller gasfyr?',
        a: 'Ja. En luft/vand-varmepumpe kobles på boligens radiatorer eller gulvvarme og laver også varmt brugsvand. Den erstatter olie-, gas- og pillefyr helt.',
      },
      {
        q: 'Skal jeg skifte mine radiatorer?',
        a: 'Som regel ikke. Varmepumpen virker fint med radiatorer, men enkelte radiatorer kan være for små. Det vurderer vi ved besigtigelsen. Gulvvarme giver den bedste effektivitet.',
      },
      {
        q: 'Hvor lang tid tager installationen?',
        a: 'Typisk 2–5 arbejdsdage, afhængigt af det eksisterende varmeanlæg. Vi aftaler en plan, så du har varme og varmt vand mest muligt undervejs.',
      },
      {
        q: 'Kan en varmepumpe kombineres med solceller?',
        a: 'Ja. Med solceller kan en del af strømmen til varmepumpen komme fra dit eget tag, hvilket sænker driftsudgiften yderligere.',
      },
    ],
  },
  {
    id: 'service',
    title: 'Service og rensning',
    items: [
      {
        q: 'Hvor ofte skal en varmepumpe serviceres?',
        a: 'Mindst én gang om året. Et serviceeftersyn holder effektiviteten oppe, forebygger driftsstop og forlænger anlæggets levetid.',
      },
      {
        q: 'Hvad koster et serviceeftersyn?',
        a: 'Serviceeftersyn af luft/luft-varmepumper koster fra 900 kr. + moms. Et eftersyn tager typisk 30–60 minutter.',
      },
      {
        q: 'Hvor ofte skal filtrene renses?',
        a: 'Producenterne anbefaler at rense filtrene hver 1–2 måned afhængigt af brug. Det kan du selv gøre. Vi viser dig hvordan.',
      },
      {
        q: 'Min varmepumpe lugter eller drypper. Hvad gør jeg?',
        a: 'En sur eller muggen lugt skyldes typisk snavs og bakterier i indedelen. Det løses med en totalrensning. Drypper anlægget, kan afløbet være stoppet. Ring til os, så kigger vi på det.',
      },
      {
        q: 'Servicerer I alle mærker?',
        a: 'Ja. Vi servicerer blandt andet Daikin, Panasonic, Mitsubishi, Samsung, Toshiba, Hyundai og Gree, også selvom vi ikke selv har installeret anlægget.',
      },
      {
        q: 'Kan det betale sig at reparere frem for at udskifte?',
        a: 'Er anlægget under 10–12 år gammelt, er reparation som regel den billigste løsning. Er det ældre, giver vi dig en ærlig vurdering af, om en ny varmepumpe kan betale sig.',
      },
    ],
  },
];

/** De 6 vigtigste spørgsmål til forsiden */
export const topFaq: FaqItem[] = [
  faqGroups[0].items[0],
  faqGroups[0].items[1],
  faqGroups[0].items[4],
  faqGroups[0].items[2],
  faqGroups[3].items[1],
  faqGroups[0].items[5],
];

export function faqJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}
