// Case studies: one entry = one page at /casi-studio/<slug> and one card on the home.
// Numbers come from the clients' own lead databases, Google Ads and Search Console.

export interface Caso {
  slug: string
  cliente: string
  settore: string
  sito: string
  titolo: string
  sintesi: string
  numeri: { valore: string; etichetta: string }[]
  problema: string[]
  fatto: string[]
  risultato: string[]
  screenshot?: string
  screenshotAlt?: string
  fonte: string // shown on the page: where the numbers come from
  aggiornato: string // ISO date the numbers were last checked
}

export const casi: Caso[] = [
  {
    slug: 'ecoefficiency',
    cliente: 'Eco Efficiency',
    settore: 'Impianti fotovoltaici, Toscana',
    sito: 'https://www.ecoefficiency.it',
    titolo: 'Richieste di preventivo vere tra 32 e 37 € l’una',
    sintesi:
      'Un installatore toscano che voleva smettere di dipendere dal passaparola. Oggi riceve richieste di preventivo ogni settimana, sa quanto gli costa ognuna e ha già chiuso contratti arrivati dal sito.',
    numeri: [
      { valore: '23', etichetta: 'richieste vere a novembre 2026, solo dalla zona servita' },
      { valore: '32–37 €', etichetta: 'costo per richiesta vera, 26 ottobre–22 novembre 2026' },
      { valore: '10.600 €', etichetta: 'valore medio dei preventivi richiesti' },
    ],
    problema: [
      'Il preventivatore online stava su un indirizzo a parte, staccato dal sito, con prezzi ormai scaduti.',
      'La pubblicità su Google spendeva, ma nessuno sapeva dire quante richieste portasse davvero e quante fossero solo clic sul numero di telefono.',
    ],
    fatto: [
      'Ho rifatto il sito con un preventivatore in pochi passi: il cliente indica casa, consumi e indirizzo, lascia il contatto e vede subito una stima di prezzo.',
      'Ogni richiesta viene salvata con la sua provenienza: Google a pagamento, ricerca normale, ChatGPT, passaparola. Così sappiamo quali soldi lavorano e quali no.',
      'Ho impostato le campagne Google sulle ricerche di chi vuole un impianto, nelle zone dove il cliente lavora davvero, togliendo le parole che portavano curiosi e cercatori di lavoro.',
      'Ogni settimana leggo i numeri e sposto il budget dove le richieste costano meno, e al cliente spiego cosa è cambiato in parole semplici.',
      'Ho misurato, con centinaia di domande, quanto spesso ChatGPT, Gemini e Perplexity nominano l’impresa quando qualcuno chiede un installatore in zona, e quali dati sbagliati riportano.',
    ],
    risultato: [
      'Dal 26 ottobre al 22 novembre 2026 ogni richiesta vera è costata tra 32 e 37 € di pubblicità. A novembre la campagna ha portato 23 richieste dalla zona servita con 841 € spesi in tutto.',
      'L’84% di chi chiede un preventivo lo fa nella stessa visita, in poco più di tre minuti. Il preventivatore toglie l’attrito: niente telefonate per avere una cifra.',
      'Alcune di queste richieste sono già diventate contratti firmati.',
    ],
    screenshot: undefined,
    screenshotAlt: 'Riepilogo delle richieste di Eco Efficiency',
    fonte: 'database delle richieste del sito e account Google Ads del cliente',
    aggiornato: '2026-11-22',
  },
  {
    slug: 'jd-events',
    cliente: 'JD Events',
    settore: 'Eventi aziendali, Firenze',
    sito: 'https://www.jdeventsrl.com',
    titolo: 'Il sito era stato bucato. Oggi porta richieste da aziende',
    sintesi:
      'Un’agenzia eventi fiorentina dal 2006 che si è ritrovata il sito pieno di pagine di casinò online, indicizzate su Google con il suo nome. Ho rimesso in piedi tutto e trasformato il sito in uno strumento che porta contatti.',
    numeri: [
      { valore: '53', etichetta: 'pagine spam che non compaiono più su Google' },
      { valore: '~500', etichetta: 'invitati nella richiesta di un’azienda di Parma arrivata dal sito' },
      { valore: '70', etichetta: 'pagine del sito nella mappa inviata a Google' },
    ],
    problema: [
      'Per il titolare la situazione era questa: chi cercava JD Events su Google trovava pagine di casinò e giochi di carte col nome dell’azienda. Una figuraccia con i clienti, e il rischio che Google penalizzasse tutto il dominio.',
    ],
    fatto: [
      'Ho messo in sicurezza il dominio e ricostruito il sito da zero, su una tecnologia moderna che non ha i punti deboli del vecchio WordPress.',
      'Ho detto a Google, pagina per pagina, che le 53 pagine spam non esistevano più, e ho collegato i vecchi indirizzi buoni a quelli nuovi per non perdere le posizioni.',
      'Poi ho costruito una sezione dedicata alle aziende con pagine per team building, convention e cene aziendali, e un modulo in due passi che chiede prima cosa serve e solo dopo i contatti.',
      'Ho collegato le campagne Google e il tracciamento: ogni richiesta arriva con la sua provenienza, così il titolare vede da dove vengono i clienti.',
    ],
    risultato: [
      'Le pagine spam non compaiono più nelle ricerche Google e il nome JD Events torna a mostrare il sito vero.',
      'Il sito porta richieste da aziende vere: tra le prime, un’azienda di Parma per l’anniversario dei 65 anni con circa 500 invitati, e diverse richieste arrivate da ChatGPT e dalla ricerca normale.',
      'Da cliente in emergenza è diventato una collaborazione continuativa su sito, campagne e visibilità.',
    ],
    screenshot: undefined,
    screenshotAlt: 'Il nuovo sito di JD Events e Google ripulito',
    fonte: 'Google Search Console e richieste ricevute dal sito',
    aggiornato: '2026-12-01',
  },
  {
    slug: 'ristrutturazioni-saronno',
    cliente: 'Ristrutturazioni Saronno',
    settore: 'Ristrutturazioni e tetti, tra Varese, Milano e Brianza',
    sito: 'https://www.ristrutturazionisaronno.it',
    titolo: '115 richieste in sei mesi, e i primi lavori già chiusi',
    sintesi:
      'Un’impresa di ristrutturazioni dell’area di Saronno che voleva lavori nella sua zona. Tra marzo e settembre 2026 sono arrivate 115 richieste tra annunci Google e sito: tre sono già lavori chiusi, sette preventivi sono aperti.',
    numeri: [
      { valore: '115', etichetta: 'richieste di preventivo, marzo–settembre 2026' },
      { valore: '3', etichetta: 'lavori chiusi, per circa 19.500 € in tutto' },
      { valore: '7', etichetta: 'preventivi inviati e ancora aperti' },
    ],
    problema: [
      'Chi cerca un’impresa di ristrutturazioni su Google scrive il lavoro e il nome del paese. Per comparire bisogna avere una pagina che risponda proprio a quella ricerca, o un annuncio che esca proprio lì.',
    ],
    fatto: [
      'Ho costruito il sito con una pagina per ogni servizio e per ogni paese della zona, collegate tra loro in modo che Google le trovi tutte.',
      'Ho attivato gli annunci dei Servizi locali di Google, quelli che compaiono in cima alla ricerca con il telefono dell’impresa.',
      'Ogni richiesta finisce in un unico elenco con la sua fase: da contattare, preventivo inviato, chiuso, perso. Così si vede subito quali lavori arrivano e quali conviene lasciar perdere.',
      'Ho preparato uno strumento che controlla ogni settimana in che posizione esce il sito per le ricerche che contano.',
    ],
    risultato: [
      'Tra marzo e settembre 2026 sono arrivate 115 richieste: 106 dagli annunci locali di Google e 9 dal modulo del sito.',
      'Tre sono già diventate lavori, per un valore stimato di circa 19.500 €, e sette preventivi sono ancora aperti. Non tutte erano buone: 28 erano lavori troppo piccoli o fuori zona, ed è proprio l’elenco a dirlo subito.',
      'In più il sito si fa trovare da solo: negli ultimi 90 giorni è comparso circa 8.000 volte nelle ricerche Google, senza pubblicità.',
    ],
    screenshot: '/screenshots/ristrutturazioni-saronno.png',
    screenshotAlt: 'Il sito di Ristrutturazioni Saronno',
    fonte: 'elenco delle richieste tenuto dall’impresa e Google Search Console',
    aggiornato: '2026-12-01',
  },
]

export function getCaso(slug: string) {
  return casi.find((c) => c.slug === slug)
}
