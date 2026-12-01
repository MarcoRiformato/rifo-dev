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
}

export const casi: Caso[] = [
  {
    slug: 'ecoefficiency',
    cliente: 'Eco Efficiency',
    settore: 'Impianti fotovoltaici, Toscana',
    sito: 'https://www.ecoefficiency.it',
    titolo: 'Richieste di preventivo vere a circa 36 € l’una',
    sintesi:
      'Un installatore toscano che voleva smettere di dipendere dal passaparola. Oggi riceve richieste di preventivo ogni settimana, sa quanto gli costa ognuna e ha già chiuso contratti arrivati dal sito.',
    numeri: [
      { valore: '23', etichetta: 'richieste vere a novembre 2026, solo dalla zona servita' },
      { valore: '≈ 36 €', etichetta: 'costo medio per richiesta (841 € di pubblicità)' },
      { valore: '10.600 €', etichetta: 'valore medio dei preventivi richiesti' },
    ],
    problema: [
      'Il sito vecchio era una vetrina: bello da vedere, ma chi lo visitava non lasciava il numero. Il preventivatore online era su un indirizzo a parte, con prezzi scaduti.',
      'La pubblicità su Google spendeva, ma nessuno sapeva dire quante richieste portasse davvero e quante fossero solo clic sul numero di telefono.',
    ],
    fatto: [
      'Ho rifatto il sito con un preventivatore in pochi passi: il cliente indica casa, consumi e indirizzo, lascia il contatto e vede subito una stima di prezzo.',
      'Ogni richiesta viene salvata con la sua provenienza: Google a pagamento, ricerca normale, ChatGPT, passaparola. Così sappiamo quali soldi lavorano e quali no.',
      'Ho impostato le campagne Google sulle ricerche di chi vuole un impianto, nelle zone dove il cliente lavora davvero, togliendo le parole che portavano curiosi e cercatori di lavoro.',
      'Ogni settimana leggo i numeri e sposto il budget dove le richieste costano meno. Il cliente riceve un riepilogo in parole semplici.',
      'Ho controllato come rispondono ChatGPT, Gemini e Perplexity quando qualcuno chiede un installatore in zona, e ho corretto i dati sbagliati che riportavano.',
    ],
    risultato: [
      'A novembre 2026 la campagna ha portato 23 richieste vere dalla zona servita con 841 € di pubblicità: circa 36 € a richiesta. Nelle quattro settimane migliori il costo è sceso tra 32 e 37 €.',
      'L’84% di chi chiede un preventivo lo fa nella stessa visita, in poco più di tre minuti. Il preventivatore toglie l’attrito: niente telefonate per avere una cifra.',
      'Alcune di queste richieste sono già diventate contratti firmati.',
    ],
    screenshot: undefined,
    screenshotAlt: 'Riepilogo delle richieste di Eco Efficiency',
  },
  {
    slug: 'jd-events',
    cliente: 'JD Events',
    settore: 'Eventi aziendali, Firenze',
    sito: 'https://www.jdeventsrl.com',
    titolo: 'Il sito era stato bucato. Oggi porta richieste da aziende come EIFFEL',
    sintesi:
      'Un’agenzia eventi fiorentina dal 2006 che si è ritrovata il sito pieno di pagine di casinò online, indicizzate su Google con il suo nome. Ho rimesso in piedi tutto e trasformato il sito in uno strumento che porta contatti.',
    numeri: [
      { valore: '53', etichetta: 'pagine spam tolte da Google' },
      { valore: '500', etichetta: 'invitati nell’evento EIFFEL arrivato dal sito' },
      { valore: '70', etichetta: 'pagine nuove indicizzate per le aziende' },
    ],
    problema: [
      'Per il titolare la situazione era questa: chi cercava JD Events su Google trovava pagine di casinò e giochi di carte col nome dell’azienda. Una figuraccia con i clienti, e il rischio che Google penalizzasse tutto il dominio.',
      'Il vecchio sito WordPress non era recuperabile in sicurezza, e ogni giorno offline erano richieste perse.',
    ],
    fatto: [
      'Ho messo in sicurezza il dominio e ricostruito il sito da zero, su una tecnologia moderna che non ha i punti deboli del vecchio WordPress.',
      'Ho detto a Google, pagina per pagina, che le 53 pagine spam non esistevano più, e ho collegato i vecchi indirizzi buoni a quelli nuovi per non perdere le posizioni.',
      'Poi ho costruito una sezione dedicata alle aziende con pagine per team building, convention e cene aziendali, e un modulo in due passi che chiede prima cosa serve e solo dopo i contatti.',
      'Ho collegato le campagne Google e il tracciamento: ogni richiesta arriva con la sua provenienza, così il titolare vede da dove vengono i clienti.',
    ],
    risultato: [
      'Le pagine spam sono sparite da Google e il nome JD Events torna a mostrare il sito vero.',
      'Il sito porta richieste da aziende vere: tra le prime, EIFFEL S.p.A. per l’anniversario dei 65 anni con circa 500 invitati, e diverse richieste arrivate da ChatGPT e dalla ricerca normale.',
      'Da cliente in emergenza è diventato una collaborazione continuativa su sito, campagne e visibilità.',
    ],
    screenshot: undefined,
    screenshotAlt: 'Il nuovo sito di JD Events e Google ripulito',
  },
  {
    slug: 'ristrutturazioni-saronno',
    cliente: 'Ristrutturazioni Saronno',
    settore: 'Ristrutturazioni, provincia di Varese',
    sito: 'https://www.ristrutturazionisaronno.it',
    titolo: 'Trovati su Google per servizio e per paese, senza pagare pubblicità',
    sintesi:
      'Un’impresa di ristrutturazioni che voleva comparire quando qualcuno nei dintorni cerca “rifare il bagno” o “ristrutturazione casa” col nome del proprio paese.',
    numeri: [
      { valore: '8.000', etichetta: 'volte mostrato su Google in 90 giorni' },
      { valore: '96', etichetta: 'visite dalla ricerca normale, senza pubblicità' },
      { valore: '0 €', etichetta: 'spesi in pubblicità per queste visite' },
    ],
    problema: [
      'Senza sito, l’impresa esisteva solo per chi la conosceva già. Chi cercava un’impresa su Google trovava i concorrenti.',
    ],
    fatto: [
      'Ho costruito il sito con una pagina per ogni servizio e per ogni paese della zona, collegate tra loro in modo che Google le trovi tutte.',
      'Ho curato la scheda Google dell’impresa e preparato uno strumento che controlla ogni settimana in che posizione esce il sito per le ricerche che contano.',
    ],
    risultato: [
      'Negli ultimi 90 giorni il sito è comparso circa 8.000 volte nelle ricerche Google e ha portato 96 visite, tutte senza pagare un euro di pubblicità.',
      'È la base su cui accendere una campagna: quando le persone ti trovano già da sole, ogni euro speso in pubblicità rende di più.',
    ],
    screenshot: '/screenshots/ristrutturazioni-saronno.png',
    screenshotAlt: 'Il sito di Ristrutturazioni Saronno',
  },
]

export function getCaso(slug: string) {
  return casi.find((c) => c.slug === slug)
}
