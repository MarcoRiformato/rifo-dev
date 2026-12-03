// One entry = one landing at /<slug>, built for a Google Ads ad group or a sector.
// Slugs start with "per-": the header hides the site menu on those paths (GTA: no links away from a landing).

export interface Landing {
  slug: `per-${string}`
  attivita: string // preselected value of the form's business-type field
  metaTitle: string
  metaDescription: string
  titolo: string
  sottotitolo: string
  benefici: string[]
  problemi: string[]
  soluzioni: { titolo: string; testo: string }[]
  esempio: { lavoro: string; zona: string; dettagli: string }
  faq: { q: string; a: string }[]
  chiusura: string
}

export const landings: Landing[] = [
  {
    slug: 'per-serramentisti',
    attivita: 'Serramenti e infissi',
    metaTitle: 'Richieste di preventivo per serramenti e infissi',
    metaDescription:
      'Richieste di preventivo per sostituzione finestre e infissi nella tua zona, da Google e ChatGPT. Sai quanto ti costa ogni richiesta prima di partire.',
    titolo: 'Richieste di preventivo per serramenti, a un costo che conosci',
    sottotitolo:
      'Faccio arrivare alla tua impresa le richieste di chi vuole cambiare finestre e infissi nella tua zona. Prima di spendere ti dico quante aspettarne e quanto ti costerà ognuna.',
    benefici: [
      'Richieste da chi cerca finestre nuove nei paesi dove lavori, non da tutta Italia',
      'Arrivano solo a te, a nome tuo: non sono contatti venduti a più imprese',
      'Ogni mese sai quante richieste sono arrivate e quanto è costata ognuna',
    ],
    problemi: [
      'Chi cambia le finestre chiede più preventivi, e spesso sceglie chi risponde per primo.',
      'I contatti comprati dai portali arrivano anche ad altre imprese, e ve li contendete sul prezzo.',
      'Quando qualcuno cerca «sostituzione finestre» col nome del tuo paese, su Google escono i concorrenti.',
    ],
    soluzioni: [
      {
        titolo: 'Annunci Google sulle ricerche giuste',
        testo:
          'Annunci che escono quando qualcuno nella tua zona cerca di cambiare finestre, porte o persiane. Niente curiosi da fuori zona, niente cercatori di lavoro.',
      },
      {
        titolo: 'Una pagina che dà una prima cifra',
        testo:
          'Un preventivatore semplice: quante finestre, che materiale, dove. Il cliente vede una stima indicativa e ti lascia il numero per il sopralluogo.',
      },
      {
        titolo: 'Trovato su Google Maps e su ChatGPT',
        testo:
          'Scheda Google curata e informazioni giuste sul sito, così quando qualcuno chiede «serramentista vicino a me» esce il tuo nome.',
      },
      {
        titolo: 'Richieste che non si perdono',
        testo:
          'Ogni richiesta ti arriva subito con lavoro, zona e telefono, e finisce in un elenco con la sua fase: da richiamare, preventivo inviato, chiuso.',
      },
    ],
    esempio: {
      lavoro: 'Sostituzione 6 finestre in PVC, casa indipendente',
      zona: 'Paese della tua zona',
      dettagli: 'Vorrebbe un sopralluogo entro il mese',
    },
    faq: [
      {
        q: 'Ho già pagato per contatti che non rispondevano. Cosa cambia?',
        a: 'Conto solo chi lascia nome e numero per un lavoro nella tua zona, e ogni richiesta finisce in un elenco con la sua fase. Se un canale porta curiosi lo vediamo nei numeri in poche settimane e lo spegniamo.',
      },
      {
        q: 'Le richieste arrivano anche ad altre imprese?',
        a: 'No. Arrivano dai tuoi annunci e dalla tua pagina, a nome della tua impresa. Non sono contatti venduti a più aziende.',
      },
      {
        q: 'Quanto devo spendere al mese?',
        a: 'Ci sono due voci: il mio lavoro, da 400 € al mese, e la pubblicità, che paghi direttamente a Google. Prima di partire ti stimo quante richieste puoi aspettarti nella tua zona e a che costo, così decidi coi numeri davanti.',
      },
      {
        q: 'Devo avere già un sito?',
        a: 'No. Se non ce l’hai o non converte, preparo io una pagina dedicata ai tuoi lavori con il preventivatore.',
      },
      {
        q: 'In quanto tempo arrivano le prime richieste?',
        a: 'Con gli annunci Google di solito nelle prime settimane. Farsi trovare su Google senza pubblicità e su ChatGPT richiede qualche mese.',
      },
    ],
    chiusura:
      'Richieste vere da chi vuole cambiare le finestre nella tua zona, che arrivano solo a te, a un costo che conosci prima di partire.',
  },
]

export function getLanding(slug: string) {
  return landings.find((l) => l.slug === slug)
}
