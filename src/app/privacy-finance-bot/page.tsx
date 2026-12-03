import { type Metadata } from 'next'
import Link from 'next/link'

import { Prose } from '@/components/Prose'
import { SimpleLayout } from '@/components/SimpleLayout'

export const metadata: Metadata = {
  title: 'Informativa privacy — Finance Bot',
  description:
    'Informativa privacy dell’applicazione personale Finance Bot, usata solo da Marco Riformato per consultare in sola lettura i propri saldi e movimenti Revolut tramite Enable Banking.',
}

export default function PrivacyFinanceBot() {
  return (
    <SimpleLayout
      title="Informativa privacy — Finance Bot"
      intro="Questa informativa riguarda esclusivamente l’applicazione personale e non commerciale «Finance Bot (personal)», usata solo da Marco Riformato per consultare i propri conti Revolut. Ultimo aggiornamento: 27 novembre 2026."
    >
      <Prose className="max-w-2xl">
        <h2>Italiano</h2>

        <h3>Titolare del trattamento</h3>
        <p>
          Il titolare del trattamento è Marco Riformato, sviluppatore freelance.
          Per qualsiasi richiesta:{' '}
          <a href="mailto:marco.riformato@gmail.com">
            marco.riformato@gmail.com
          </a>
          .
        </p>

        <h3>Di che applicazione si tratta</h3>
        <p>
          Finance Bot è un’applicazione privata, personale e non commerciale,
          usata esclusivamente dal titolare per visualizzare i saldi e i
          movimenti del proprio conto Revolut a fini di pianificazione personale
          delle spese. Non è un servizio offerto al pubblico e non ha altri
          utenti.
        </p>

        <h3>Quali dati vengono letti e perché</h3>
        <p>
          L’applicazione accede, in sola lettura, ai saldi e alle transazioni
          del conto Revolut personale del titolare. L’accesso avviene tramite
          Enable Banking, un Account Information Service Provider (AISP)
          autorizzato, nel quadro della direttiva europea sui servizi di
          pagamento (PSD2). L’applicazione non può disporre pagamenti,
          trasferire denaro o modificare il conto.
        </p>

        <h3>Come vengono conservati i dati</h3>
        <p>
          I dati restano su sistemi privati del titolare, usati solo per questa
          finalità personale. Non sono condivisi con terzi, non sono venduti e
          non vengono usati per profilazione commerciale o marketing.
        </p>

        <h3>Base giuridica e consenso</h3>
        <p>
          L’accesso si basa sul consenso esplicito dato dal titolare nell’app
          Revolut (e, se richiesto, nel flusso Enable Banking). Il consenso ha
          una durata massima di 180 giorni e può essere revocato in qualsiasi
          momento dall’app Revolut o da Enable Banking. Dopo la revoca o la
          scadenza, l’applicazione non potrà più leggere i dati del conto finché
          il consenso non verrà rinnovato.
        </p>

        <h3>Diritti</h3>
        <p>
          In qualità di interessato, il titolare può esercitare i diritti
          previsti dal Regolamento (UE) 2016/679 (GDPR), tra cui accesso,
          rettifica, cancellazione, limitazione, opposizione e revoca del
          consenso. Le richieste possono essere inviate all’indirizzo email
          indicato sopra. È inoltre possibile presentare un reclamo all’Autorità
          Garante per la protezione dei dati personali.
        </p>

        <h3>Altri soggetti coinvolti</h3>
        <p>
          Revolut fornisce il conto e gestisce l’autorizzazione all’accesso.
          Enable Banking, in qualità di AISP autorizzato, intermedia l’accesso
          in sola lettura ai dati del conto. I trattamenti effettuati da questi
          soggetti sono regolati dalle rispettive informative.
        </p>

        <p>
          Si vedano anche i{' '}
          <Link href="/terms-finance-bot">termini di utilizzo</Link>.
        </p>

        <hr />

        <h2>English</h2>

        <h3>Data controller</h3>
        <p>
          The data controller is Marco Riformato, a freelance developer.
          Contact:{' '}
          <a href="mailto:marco.riformato@gmail.com">
            marco.riformato@gmail.com
          </a>
          .
        </p>

        <h3>What this application is</h3>
        <p>
          Finance Bot is a private, personal, non-commercial application used
          only by the controller to view the balances and transactions of his
          own Revolut account for personal budgeting. It is not a service
          offered to the public and has no other users.
        </p>

        <h3>What data is read and why</h3>
        <p>
          The application reads, on a read-only basis, the balances and
          transactions of the controller’s personal Revolut account. Access is
          provided through Enable Banking, a licensed Account Information
          Service Provider (AISP), under the EU Payment Services Directive
          (PSD2). The application cannot make payments, move money, or change
          the account.
        </p>

        <h3>How the data is stored</h3>
        <p>
          The data is stored privately on the controller’s own systems and used
          only for this personal purpose. It is not shared with third parties,
          not sold, and not used for commercial profiling or marketing.
        </p>

        <h3>Legal basis and consent</h3>
        <p>
          Access is based on the explicit consent the controller grants in the
          Revolut app (and, where required, in the Enable Banking flow). Consent
          is valid for up to 180 days and can be revoked at any time in the
          Revolut app or through Enable Banking. After revocation or expiry, the
          application can no longer read the account until consent is renewed.
        </p>

        <h3>Rights</h3>
        <p>
          The controller may exercise the rights provided by Regulation (EU)
          2016/679 (GDPR), including access, rectification, erasure,
          restriction, objection, and withdrawal of consent, by emailing the
          address above. A complaint may also be lodged with the Italian Data
          Protection Authority (Garante per la protezione dei dati personali).
        </p>

        <h3>Other parties involved</h3>
        <p>
          Revolut provides the account and handles the authorisation of access.
          Enable Banking, as a licensed AISP, intermediates read-only access to
          the account data. Processing by those parties is governed by their own
          notices.
        </p>

        <p>
          See also the <Link href="/terms-finance-bot">terms of use</Link>.
        </p>
      </Prose>
    </SimpleLayout>
  )
}
