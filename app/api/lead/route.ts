import { NextResponse } from 'next/server';

type Lead = Record<string, unknown>;

const labels: Record<string, string> = {
  segment: 'Kundetype',
  type: 'Behov',
  size: 'Størrelse',
  heating: 'Opvarmning i dag',
  postcode: 'Postnummer',
  name: 'Navn',
  company: 'Virksomhed',
  phone: 'Telefon',
  email: 'E-mail',
  message: 'Besked',
  page: 'Sendt fra side',
};

function str(v: unknown, max = 500) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export async function POST(req: Request) {
  let body: Lead;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Ugyldig forespørgsel' }, { status: 400 });
  }

  // Honeypot: bots udfylder det skjulte felt. Svar "ok" uden at sende noget.
  if (str(body.website)) return NextResponse.json({ ok: true });

  const lead = Object.fromEntries(
    Object.keys(labels).map((k) => [k, str(body[k], k === 'message' ? 2000 : 200)]),
  ) as Record<keyof typeof labels, string>;

  if (lead.name.length < 2 || lead.phone.replace(/\D/g, '').length < 8 || !/^\d{4}$/.test(lead.postcode)) {
    return NextResponse.json({ ok: false, error: 'Udfyld navn, telefon og postnummer' }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL ?? 'husen@husengruppen.dk';
  const from = process.env.LEAD_FROM_EMAIL ?? 'Husen Gruppen hjemmeside <tilbud@husengruppen.dk>';

  if (!apiKey) {
    console.warn('[lead] RESEND_API_KEY mangler – lead blev ikke sendt:', lead);
    if (process.env.NODE_ENV === 'production') {
      return NextResponse.json({ ok: false, error: 'E-mail er ikke sat op' }, { status: 500 });
    }
    return NextResponse.json({ ok: true, dev: true });
  }

  const rows = Object.entries(labels)
    .filter(([k]) => lead[k])
    .map(
      ([k, l]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#56656f">${l}</td><td style="padding:4px 0"><strong>${escapeHtml(lead[k])}</strong></td></tr>`,
    )
    .join('');

  const subject = `Ny tilbudsforespørgsel: ${lead.name} (${lead.postcode}) – ${lead.type || 'ukendt'}, ${lead.segment || ''}`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: lead.email || undefined,
      subject,
      html: `<h2>Ny forespørgsel fra husengruppen.dk</h2><p>Lovet svar inden for 48 timer.</p><table>${rows}</table>`,
      text: Object.entries(labels)
        .filter(([k]) => lead[k])
        .map(([k, l]) => `${l}: ${lead[k]}`)
        .join('\n'),
    }),
  });

  if (!res.ok) {
    console.error('[lead] Resend-fejl', res.status, await res.text());
    return NextResponse.json({ ok: false, error: 'Kunne ikke sende' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
