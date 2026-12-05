// Case studies: one entry = one page at /casi-studio/<slug> and one card on the home.
// Numbers come from the clients' own lead databases, Google Ads and Search Console.
// In problema/fatto/risultato, **text** is shown bold and _text_ italic.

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
  schermate?: {
    src: string
    alt: string
    didascalia: string
    numeri: { valore: string; etichetta: string }[] // big numbers shown beside the screenshot
  }[] // dashboard screenshots (GSC, Google Ads), cost metrics never selected
  approfondimento?: { titolo: string; testo: string; href: string; cta: string } // highlighted box after "Cosa ho fatto"
  esclusiva?: boolean // road-sign notice at the top: national exclusivity in solar and energy
  fonte: string // shown on the page: where the numbers come from
  aggiornato: string // ISO date the numbers were last checked
}

export const casi: Caso[] = [
  {
    slug: 'ristrutturazioni-saronno',
    cliente: 'Ristrutturazioni Saronno',
    settore: 'Ristrutturazioni e tetti, tra Varese, Milano e Brianza',
    sito: 'https://www.ristrutturazionisaronno.it',
    titolo:
      '344 contatti da Google, e circa 15 € di lavori per ogni euro di pubblicità',
    sintesi:
      'Un’impresa di ristrutturazioni dell’area di Saronno che voleva lavori nella sua zona. Tra marzo e novembre 2026 gli annunci di Google hanno portato 344 contatti, 10 preventivi inviati per oltre 130.000 € e 3 lavori chiusi per 19.500 €, con circa 1.280 € di pubblicità.',
    numeri: [
      {
        valore: '344',
        etichetta:
          'contatti da Google tra telefonate e messaggi, marzo–novembre 2026',
      },
      {
        valore: '19.500 €',
        etichetta: 'di lavori acquisiti con 3 lavori chiusi (valore firmato)',
      },
      {
        valore: '~15 €',
        etichetta: 'di lavori chiusi per ogni euro di pubblicità',
      },
    ],
    problema: [
      'Chi cerca un’impresa di ristrutturazioni su Google scrive il lavoro e il nome del paese. Per comparire bisogna avere una pagina che risponda proprio a quella ricerca, o un annuncio che esca proprio lì.',
    ],
    fatto: [
      'Ho costruito il sito con una pagina per ogni servizio e per ogni paese della zona, collegate tra loro in modo che Google le trovi tutte.',
      'Ho attivato gli annunci dei Servizi locali di Google, quelli che compaiono in cima alla ricerca con il telefono dell’impresa.',
      'Ogni richiesta finisce in un **CRM con la sua fase**: da contattare, preventivo inviato, chiuso, perso. Così si vede subito quali lavori arrivano e quali conviene lasciar perdere.',
      'Ho preparato uno strumento che controlla ogni settimana in che posizione esce il sito per le ricerche che contano.',
    ],
    risultato: [
      'Tra marzo e novembre 2026 gli annunci dei Servizi locali di Google hanno portato **344 contatti** tra telefonate e messaggi, a **meno di 7 € l’uno**.',
      '**106 richieste** sono state gestite e seguite una per una nel CRM. Ne sono usciti **10 preventivi inviati, per un valore di oltre 130.000 €**.',
      '**3 lavori chiusi, per 19.500 € di lavori acquisiti**, con circa 1.280 € di pubblicità in tutto: _ogni euro speso ha portato circa 15 € di lavori chiusi_.',
      'In più il sito si fa trovare da solo: dalla messa online di febbraio è comparso **16.900 volte** nelle ricerche Google e ha ricevuto 305 clic, senza pubblicità.',
    ],
    screenshot: '/screenshots/ristrutturazioni-saronno.png',
    screenshotAlt: 'Il sito di Ristrutturazioni Saronno',
    schermate: [
      {
        src: '/screenshots/saronno-gsc.jpg',
        alt: 'Search Console di ristrutturazionisaronno.it dalla messa online a novembre 2026',
        didascalia:
          'Search Console, dalla messa online di febbraio a novembre 2026, senza pubblicità.',
        numeri: [
          {
            valore: '16.900',
            etichetta: 'apparizioni su Google dalla messa online',
          },
          { valore: '305', etichetta: 'clic senza pubblicità' },
        ],
      },
    ],
    fonte:
      'CRM delle richieste tenuto dall’impresa, Google Annunci di Servizi Locali e Google Search Console',
    aggiornato: '2026-12-04',
  },
  {
    slug: 'ecoefficiency',
    cliente: 'Eco Efficiency',
    settore: 'Impianti fotovoltaici, Toscana',
    sito: 'https://www.ecoefficiency.it',
    esclusiva: true,
    titolo: 'Richieste di preventivo ogni settimana, e contratti già firmati',
    sintesi:
      'Un installatore toscano che voleva smettere di dipendere dal passaparola. Oggi riceve richieste di preventivo ogni settimana, sa quanto gli costa ognuna e ha già chiuso contratti arrivati dal sito.',
    numeri: [
      {
        valore: '23',
        etichetta: 'richieste vere a novembre 2026, solo dalla zona servita',
      },
      {
        valore: '+410%',
        etichetta:
          'apparizioni su Google senza pubblicità, settembre–novembre 2026 sul 2025',
      },
      {
        valore: '+1.600%',
        etichetta:
          'apparizioni nelle risposte AI di Google, da settembre rispetto a maggio–agosto 2026',
      },
    ],
    problema: [
      'Il preventivatore online stava su un indirizzo a parte, staccato dal sito, con prezzi ormai scaduti.',
      'La pubblicità su Google spendeva, ma nessuno sapeva dire quante richieste portasse davvero e quante fossero solo clic sul numero di telefono.',
    ],
    fatto: [
      'Ho rifatto il sito con un preventivatore in pochi passi: il cliente indica casa, consumi e indirizzo, lascia il contatto e **vede subito una stima di prezzo**.',
      'Ogni richiesta viene salvata con la sua provenienza: Google a pagamento, ricerca normale, ChatGPT, passaparola. _Così sappiamo quali soldi lavorano e quali no._',
      'Sul sito tracciamo in dettaglio cosa fanno le persone: **dove cliccano, come si muovono, fin dove scorrono la pagina e dove si fermano** nel preventivatore. _Ogni modifica parte da lì, non da un’impressione._',
      'Ho impostato le campagne Google sulle ricerche di chi vuole un impianto, nelle zone dove il cliente lavora davvero, togliendo le parole che portavano curiosi e cercatori di lavoro.',
      'Ogni settimana leggo i numeri e sposto il budget dove le richieste costano meno, e al cliente spiego cosa è cambiato in parole semplici.',
      'Ho scritto guide che rispondono alle domande vere dei clienti, come comunità energetiche, pratiche GSE e scambio sul posto: in tre mesi sono tra le pagine che portano più visite da Google.',
      'Ho misurato, con centinaia di domande, quanto spesso ChatGPT, Gemini e Perplexity nominano l’impresa quando qualcuno chiede un installatore in zona, e quali dati sbagliati riportano.',
    ],
    risultato: [
      'A novembre 2026 la pubblicità ha portato **23 richieste vere** dalla zona servita. Il costo di ognuna lo seguiamo settimana per settimana.',
      'Anche senza pubblicità il sito si vede molto di più: tra settembre e novembre 2026 è comparso su Google il **410% di volte in più** rispetto agli stessi mesi del 2025 col vecchio sito, e ha ricevuto più del doppio dei clic (+111%). La posizione media è salita **dalla seconda alla prima pagina di Google**: 9,1 a novembre, contro 19,8 prima del nuovo sito.',
      'Cresce anche la presenza nelle risposte dell’intelligenza artificiale di Google: da settembre l’impresa ci compare in media **172 volte a settimana**, contro meno di 10 tra maggio e agosto.',
      '**L’84% di chi chiede un preventivo lo fa nella stessa visita**, in poco più di tre minuti. Il preventivatore toglie l’attrito: _niente telefonate per avere una cifra_.',
      'Alcune di queste richieste sono **già diventate contratti firmati**.',
    ],
    screenshot: undefined,
    screenshotAlt: 'Riepilogo delle richieste di Eco Efficiency',
    schermate: [
      {
        src: '/screenshots/eco-gsc.jpg',
        alt: 'Search Console di ecoefficiency.it, clic e impressioni da settembre a novembre 2026',
        didascalia:
          'Search Console, 13 settembre – 30 novembre 2026: ricerca normale, senza pubblicità.',
        numeri: [
          {
            valore: '+410%',
            etichetta: 'apparizioni su Google, settembre–novembre sul 2025',
          },
          { valore: '+111%', etichetta: 'clic dalla ricerca normale' },
          {
            valore: '9,1',
            etichetta:
              'posizione media a novembre: era 19,8, in seconda pagina',
          },
        ],
      },
      {
        src: '/screenshots/eco-ads.jpg',
        alt: 'Google Ads di Eco Efficiency, panoramica dal 25 settembre al 2 dicembre 2026',
        didascalia:
          'Google Ads, 25 settembre – 2 dicembre 2026: clic, apparizioni e conversioni.',
        numeri: [
          {
            valore: '+475%',
            etichetta:
              'richieste vere dalla pubblicità: da 4 a ottobre, primo mese, a 23 a novembre',
          },
          {
            valore: '84%',
            etichetta: 'chiede il preventivo nella stessa visita',
          },
          {
            valore: '3 min',
            etichetta: 'in media dall’arrivo sul sito alla richiesta',
          },
        ],
      },
    ],
    fonte:
      'database delle richieste del sito, Google Ads e Google Search Console',
    aggiornato: '2026-12-03',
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
      {
        valore: '+440%',
        etichetta:
          'clic da Google senza pubblicità, settembre–novembre 2026 sul 2025',
      },
      {
        valore: '0 → 4',
        etichetta:
          'richieste aziendali dagli annunci, prima e dopo la ricostruzione',
      },
      {
        valore: '~500',
        etichetta:
          'invitati nella richiesta di un’azienda di Parma arrivata dal sito',
      },
    ],
    problema: [
      'Per il titolare la situazione era questa: chi cercava JD Events su Google trovava pagine di casinò e giochi di carte col nome dell’azienda. _Una figuraccia con i clienti_, e il rischio che Google penalizzasse tutto il dominio.',
    ],
    fatto: [
      'Ho messo in sicurezza il dominio e ricostruito il sito da zero, su una tecnologia moderna che non ha i punti deboli del vecchio WordPress.',
      'Ho detto a Google, pagina per pagina, che le **53 pagine spam** non esistevano più, e ho collegato i vecchi indirizzi buoni a quelli nuovi per non perdere le posizioni.',
      'Poi ho costruito una sezione dedicata alle aziende con pagine per team building, convention e cene aziendali, e un modulo in due passi che chiede prima cosa serve e solo dopo i contatti.',
      'Ho collegato le campagne Google e un tracciamento dettagliato: ogni richiesta arriva con la sua provenienza, e di chi visita le pagine per le aziende vediamo **clic, movimenti e scorrimento**. Così il titolare sa da dove vengono i clienti _e dove si perdono_.',
    ],
    risultato: [
      'Le pagine spam non compaiono più nelle ricerche Google e il nome JD Events torna a mostrare il sito vero.',
      'Tra settembre e novembre 2026 il sito ha ricevuto da Google, senza pubblicità, il **440% di clic in più** rispetto agli stessi mesi del 2025.',
      'Da giugno a settembre la pubblicità non aveva portato nessuna richiesta da aziende. Dopo la ricostruzione della campagna e delle pagine per le aziende, **le prime due sono arrivate lo stesso giorno**, e nelle prime sette settimane sono state quattro.',
      'Il sito porta richieste da aziende vere: tra le prime, un’azienda di Parma per l’anniversario dei 65 anni con **circa 500 invitati**, e diverse richieste arrivate da ChatGPT e dalla ricerca normale.',
      'Da cliente in emergenza è diventato una collaborazione continuativa su sito, campagne e visibilità.',
    ],
    screenshot: undefined,
    screenshotAlt: 'Il nuovo sito di JD Events e Google ripulito',
    schermate: [
      {
        src: '/screenshots/jd-gsc.jpg',
        alt: 'Search Console di jdeventsrl.com, settembre–novembre 2026 a confronto con il 2025',
        didascalia:
          'Search Console, settembre–novembre 2026 contro gli stessi mesi del 2025.',
        numeri: [
          { valore: '+440%', etichetta: 'clic da Google: 721 contro 133' },
          { valore: '+285%', etichetta: 'apparizioni: 5.000 contro 1.300' },
        ],
      },
      {
        src: '/screenshots/jd-ads.jpg',
        alt: 'Google Ads di JD Events dopo la ricostruzione, dal 25 settembre al 2 dicembre 2026',
        didascalia:
          'Google Ads dal 25 settembre, dopo la ricostruzione: 786 clic e 10 conversioni.',
        numeri: [
          { valore: '10', etichetta: 'conversioni dagli annunci' },
          { valore: '9%', etichetta: 'di chi vede l’annuncio ci clicca sopra' },
          {
            valore: '0 → 4',
            etichetta: 'richieste aziendali dagli annunci, prima e dopo',
          },
        ],
      },
    ],
    fonte: 'Google Search Console, Google Ads e richieste ricevute dal sito',
    aggiornato: '2026-12-03',
  },
  {
    slug: 'fattoria-bonaparte',
    cliente: 'Fattoria Bonaparte',
    settore: 'Azienda agricola con ristorante, Isola d’Elba',
    sito: 'https://www.elba-fattoriabonaparte.it',
    titolo:
      'Prenotazioni raddoppiate a parità di turisti, e la domenica migliore dell’anno',
    sintesi:
      'Un’azienda agricola all’Elba con ristorante e vendita diretta. Sito nuovo, Google, pubblicità su Facebook e Instagram e uno strumento che prevede gli incassi: a parità di turisti sull’isola le prenotazioni sono raddoppiate, e negli eventi della domenica ogni euro di pubblicità ne ha riportati da 5 a 8.',
    numeri: [
      {
        valore: '+111%',
        etichetta:
          'prenotazioni al giorno da giugno a settembre 2026, con gli hotel dell’isola pieni allo stesso modo',
      },
      {
        valore: '500–800%',
        etichetta:
          'ritorno della pubblicità negli eventi della domenica: incasso tra 5 e 8 volte la spesa',
      },
      {
        valore: '3.050',
        etichetta: 'clic da Google in 16 mesi, senza pubblicità',
      },
    ],
    problema: [
      'L’azienda agricola Fattoria Bonaparte, all’Elba, ha un ristorante e vendita diretta di vino, olio e miele. Prima del nuovo sito su Google quasi non esisteva.',
      'I clienti decidono all’ultimo: **8 prenotazioni su 10 arrivano il giorno stesso**, 3 su 4 per la sera. La pubblicità deve trovarli mentre sono già sull’isola e scelgono dove mangiare.',
      'In più Meta contava le visite alla pagina di prenotazione, non le prenotazioni vere: i suoi numeri da soli non dicevano se la pubblicità rendeva.',
    ],
    fatto: [
      'Ho fatto il sito nuovo da zero, con centinaia di pagine su prodotti, vini e zona, e ho curato la scheda Google.',
      'Per tutta la stagione ho seguito le campagne su Facebook e Instagram. Per gli eventi della domenica, come il maialino allo spiedo, ho fatto campagne dedicate con data e piatto precisi: in media 100–150 € a evento.',
      'Ho misurato l’effetto vero incrociando cassa e agenda delle prenotazioni: periodi con più e meno pubblicità messi a confronto, a parità di turisti sull’isola.',
      'Ho costruito uno strumento che prevede l’incasso del mese giorno per giorno, partendo dalle presenze negli hotel dell’isola, dal meteo e dal giorno della settimana. Dice quando una giornata copre i costi e quando conviene restare chiusi, e si corregge da solo sera per sera con gli incassi veri.',
      'Accanto c’è un assistente AI per la ristorazione: caricando i prodotti venduti mostra cosa vende di più e di meno, quali piatti vanno insieme, che prezzi fare, a che ore e con quali turni conviene aprire.',
    ],
    risultato: [
      'A giugno e a settembre gli hotel dell’isola erano pieni allo stesso modo. Con più pubblicità, a settembre le prenotazioni al giorno sono passate **da 0,9 a 1,9 (+111%)**, e su 100 clienti quelli che avevano prenotato sono passati da 5,8 a 10,3.',
      'La campagna principale ha riportato **circa 3 euro di incasso per ogni euro speso**, quando per andare in pari a quest’attività basta meno di 1,5.',
      'Gli eventi della domenica sono andati ancora meglio: su una decina, ogni euro di pubblicità ne ha riportati in media da 5 a 8 di incasso, cioè un ritorno **tra il 500 e l’800%**. Uno, misurato al centesimo: _150 € di inserzione, 849 € di incasso._ Il 20 settembre è stata la domenica migliore dell’anno, +144% rispetto a una domenica normale.',
      '_Non tutto ha reso subito_: la prima campagna, a inizio estate, è arrivata appena sopra il pareggio. La seconda, a parità di condizioni, ha portato circa il doppio delle prenotazioni per ogni euro.',
      'Anche Google lavora da solo: 3.050 clic in 16 mesi senza pubblicità, +36% ad agosto–settembre 2026 rispetto al 2025, e posizione media 2,1 per “azienda agricola elba”.',
    ],
    screenshot: '/screenshots/fattoria-bonaparte.png',
    screenshotAlt: 'Il sito di Fattoria Bonaparte',
    schermate: [
      {
        src: '/screenshots/fattoria-gsc.jpg',
        alt: 'Search Console di elba-fattoriabonaparte.it da agosto 2025 a novembre 2026',
        didascalia:
          'Search Console, agosto 2025 – novembre 2026: due stagioni senza pubblicità.',
        numeri: [
          {
            valore: '+36%',
            etichetta: 'clic ad agosto–settembre 2026 sul 2025',
          },
          { valore: '3.050', etichetta: 'clic da Google in 16 mesi' },
          {
            valore: '2,1',
            etichetta: 'posizione media per “azienda agricola elba”',
          },
        ],
      },
    ],
    approfondimento: {
      titolo: 'Lo strumento AI che prevede gli incassi',
      testo:
        'Ogni sera riceve l’incasso e ricalcola il mese: quanto entrerà, quali giorni coprono i costi, quando conviene restare chiusi, cosa vende e a che ore. Lo posso adattare alla tua attività.',
      href: '/strumento-ai',
      cta: 'Guarda cosa fa →',
    },
    fonte:
      'cassa e agenda delle prenotazioni del ristorante, Meta Ads, occupazione degli hotel dell’Elba e Google Search Console',
    aggiornato: '2026-12-03',
  },
]

export function getCaso(slug: string) {
  return casi.find((c) => c.slug === slug)
}

// Smaller projects, shown under "Mostra altri progetti". Numbers from Google Search Console
// (16 months to 1 Dec 2026), the live sites (3 Dec 2026) or the old portfolio; projects without numbers show the work only.
export interface Progetto {
  nome: string
  cosa: string
  fatto: string
  numeri?: { valore: string; etichetta: string }[]
  sito?: string
  screenshot?: string
}

export const altriProgetti: Progetto[] = [
  {
    nome: 'Avvocato Giuseppe Inglese',
    cosa: 'Studio legale, Genova',
    fatto: 'Sito completo, con articoli che lo studio pubblica da solo.',
    numeri: [
      { valore: '6.860', etichetta: 'apparizioni su Google in 16 mesi' },
      { valore: '368', etichetta: 'clic da Google, senza pubblicità' },
    ],
    sito: 'https://avvocatogiuseppeinglese.it',
    screenshot: '/screenshots/avvocato.png',
  },
  {
    nome: 'Pacino Giardini',
    cosa: 'Giardiniere, Isola d’Elba',
    fatto:
      'Sito nuovo con la richiesta di preventivo in primo piano, pensato prima di tutto per il telefono. In arrivo online.',
    screenshot: '/screenshots/pacino-giardini.jpg',
  },
  {
    nome: 'Forum Giovani Elba',
    cosa: 'Rappresentanza giovanile dei 7 comuni dell’Elba',
    fatto:
      'Uno dei miei primi progetti da libero professionista, per la comunità: una piattaforma su misura per articoli, documenti e votazioni online.',
    numeri: [
      { valore: '400+', etichetta: 'ragazzi che votano online ogni anno' },
      { valore: '43', etichetta: 'articoli pubblicati dal Forum' },
      { valore: '13', etichetta: 'documenti ufficiali consultabili' },
    ],
    sito: 'https://forumgiovanielba.it',
    screenshot: '/screenshots/forum-giovani-elba.jpg',
  },
  {
    nome: 'JD Outlet',
    cosa: 'Negozio online di allestimenti usati, gruppo JD Events',
    fatto:
      'E-commerce su misura: lo staff carica i pezzi dal telefono, e arredi e luci già usati negli eventi tornano in circolo invece di restare in magazzino o finire buttati.',
    numeri: [
      { valore: '42', etichetta: 'pezzi da eventi rimessi in vendita' },
      { valore: '8', etichetta: 'categorie, dagli arredi alle luci' },
    ],
    screenshot: '/screenshots/jdoutlet.png',
  },
  {
    nome: 'Flexicare Italia',
    cosa: 'Startup',
    fatto:
      'Lavoro per una startup: una landing page veloce con un solo scopo, far lasciare il contatto.',
    screenshot: '/screenshots/flexicare.png',
  },
  {
    nome: 'Comunali di Portoferraio',
    cosa: 'Campagna elettorale comunale',
    fatto: 'Sito leggerissimo che si apre all’istante anche con poco segnale.',
    screenshot: '/screenshots/campagna-comunale.png',
  },
  {
    nome: 'Rank Tracker',
    cosa: 'Strumento mio, usato con i clienti',
    fatto:
      'Controlla nel tempo dove compaiono i clienti su Google, ricerca per ricerca e paese per paese.',
  },
]
