import { type Metadata } from 'next'
import Link from 'next/link'

import { Prose } from '@/components/Prose'
import { SimpleLayout } from '@/components/SimpleLayout'

export const metadata: Metadata = {
  title: 'Termini di utilizzo — Finance Bot',
  description:
    'Termini di utilizzo dell’applicazione personale Finance Bot, usata solo da Marco Riformato per consultare in sola lettura i propri saldi e movimenti Revolut.',
}

export default function TermsFinanceBot() {
  return (
    <SimpleLayout
      title="Termini di utilizzo — Finance Bot"
      intro="Questi termini riguardano esclusivamente l’applicazione personale e non commerciale «Finance Bot (personal)». Non si tratta di un servizio offerto al pubblico. Ultimo aggiornamento: 27 novembre 2026."
    >
      <Prose className="max-w-2xl">
        <h2>Italiano</h2>

        <h3>Chi usa l’applicazione</h3>
        <p>
          Finance Bot è un’applicazione privata, sviluppata e usata unicamente
          da Marco Riformato (contatto:{' '}
          <a href="mailto:marco.riformato@gmail.com">
            marco.riformato@gmail.com
          </a>
          ) per consultare i saldi e i movimenti del proprio conto Revolut a
          fini di pianificazione personale delle spese. L’uso è personale e non
          commerciale. Nessun terzo è autorizzato a usare l’applicazione.
        </p>

        <h3>Cosa fa e cosa non fa</h3>
        <p>
          L’applicazione legge, in sola lettura, saldi e transazioni tramite
          Enable Banking, un Account Information Service Provider (AISP)
          autorizzato, nel quadro della direttiva europea PSD2. Il consenso
          all’accesso viene dato nell’app Revolut e ha una durata massima di 180
          giorni; può essere revocato in qualsiasi momento. L’applicazione non
          dispone pagamenti, non trasferisce denaro e non modifica il conto.
        </p>

        <h3>Nessun servizio al pubblico</h3>
        <p>
          Queste pagine e questa applicazione non costituiscono un’offerta di
          servizi a terzi, un prodotto commerciale o un rapporto contrattuale
          con il pubblico. Non vengono forniti account, supporto o accesso a
          dati bancari di altre persone.
        </p>

        <h3>Nessuna garanzia</h3>
        <p>
          L’applicazione è messa a disposizione «così com’è», senza garanzie di
          alcun tipo, esplicite o implicite, inclusa la garanzia di
          funzionamento ininterrotto, di assenza di errori o di completezza o
          aggiornamento dei dati letti dal conto. Revolut e Enable Banking
          restano soggetti alle rispettive condizioni.
        </p>

        <h3>Responsabilità</h3>
        <p>
          Nei limiti consentiti dalla legge, Marco Riformato non è responsabile
          di danni derivanti dall’uso o dal mancato funzionamento
          dell’applicazione, né di interruzioni, ritardi o inesattezze nei dati
          provenienti da Revolut o Enable Banking.
        </p>

        <p>
          Si veda anche l’{' '}
          <Link href="/privacy-finance-bot">informativa privacy</Link>.
        </p>

        <hr />

        <h2>English</h2>

        <h3>Who uses the application</h3>
        <p>
          Finance Bot is a private application, developed and used solely by
          Marco Riformato (contact:{' '}
          <a href="mailto:marco.riformato@gmail.com">
            marco.riformato@gmail.com
          </a>
          ) to view the balances and transactions of his own Revolut account for
          personal budgeting. Use is personal and non-commercial. No third party
          is authorised to use the application.
        </p>

        <h3>What it does and does not do</h3>
        <p>
          The application reads, on a read-only basis, balances and transactions
          through Enable Banking, a licensed Account Information Service
          Provider (AISP), under the EU Payment Services Directive (PSD2).
          Access is granted in the Revolut app, lasts up to 180 days, and can be
          revoked at any time. The application cannot make payments, move money,
          or change the account.
        </p>

        <h3>No service to the public</h3>
        <p>
          These pages and this application are not an offer of services to third
          parties, a commercial product, or a contract with the public. No
          accounts, support, or access to anyone else’s bank data are provided.
        </p>

        <h3>No warranty</h3>
        <p>
          The application is provided “as is”, without warranties of any kind,
          express or implied, including uninterrupted operation, freedom from
          errors, or the completeness or timeliness of account data. Revolut and
          Enable Banking remain subject to their own terms.
        </p>

        <h3>Liability</h3>
        <p>
          To the extent permitted by law, Marco Riformato is not liable for
          damage arising from the use or failure of the application, or from
          interruptions, delays, or inaccuracies in data coming from Revolut or
          Enable Banking.
        </p>

        <p>
          See also the <Link href="/privacy-finance-bot">privacy notice</Link>.
        </p>
      </Prose>
    </SimpleLayout>
  )
}
