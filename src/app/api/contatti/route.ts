import { NextResponse, type NextRequest } from 'next/server'
import nodemailer from 'nodemailer'

// Env: GMAIL_USER + GMAIL_APP_PASSWORD (Gmail app password), ADMIN_EMAIL (recipient, defaults to GMAIL_USER).

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : ''

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Richiesta non valida' }, { status: 400 })
  }

  // Bots fill the hidden field: pretend success, send nothing.
  if (clean(body.sito_web, 200)) return NextResponse.json({ ok: true })

  const nome = clean(body.nome, 120)
  const attivita = clean(body.attivita, 60)
  const telefono = clean(body.telefono, 40)
  const messaggio = clean(body.messaggio, 2000)
  const spesa = clean(body.spesa, 60)
  const source = clean(body.source, 60)
  const page = clean(body.page, 500)

  if (
    !nome ||
    !attivita ||
    !/^[+\d][\d\s./-]{5,}$/.test(telefono) ||
    !body.privacy
  ) {
    return NextResponse.json(
      { error: 'Dati mancanti o non validi' },
      { status: 400 },
    )
  }

  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  const to = process.env.ADMIN_EMAIL || user
  if (!user || !pass || !to) {
    console.error(
      'contatti: GMAIL_USER / GMAIL_APP_PASSWORD not set, lead not sent',
      { nome, telefono },
    )
    return NextResponse.json(
      { error: 'Invio non configurato' },
      { status: 500 },
    )
  }

  const rows: [string, string][] = [
    ['Nome', nome],
    ['Attività', attivita],
    ['Telefono', telefono],
    ['Spesa mensile per trovare clienti', spesa || '-'],
    ['Messaggio', messaggio || '-'],
    ['Modulo', source || '-'],
    ['Pagina', page || '-'],
  ]

  try {
    await nodemailer
      .createTransport({ service: 'gmail', auth: { user, pass } })
      .sendMail({
        from: `rifo-dev.it <${user}>`,
        to,
        subject: `Nuova richiesta: ${nome} (${attivita}${spesa ? `, ${spesa}` : ''})`,
        text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
        html: `<table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`,
      })
  } catch (err) {
    // Logged so the lead is not lost if the mail fails.
    console.error(
      'contatti: send failed',
      { nome, attivita, telefono, messaggio },
      err,
    )
    return NextResponse.json({ error: 'Invio non riuscito' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
