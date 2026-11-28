// Vercel Serverless Function: menerima form kontak lalu mengirimnya ke emailmu lewat Resend.
// Variabel lingkungan yang dibutuhkan (isi di Vercel > Settings > Environment Variables):
//   RESEND_API_KEY  = kunci API dari resend.com
//   CONTACT_TO      = email tujuan (pakai email yang kamu gunakan untuk mendaftar Resend)

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Metode tidak diizinkan.' })

  const key = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO
  if (!key || !to) return res.status(500).json({ error: 'Server belum dikonfigurasi (RESEND_API_KEY / CONTACT_TO).' })

  const { name = '', email = '', phone = '', message = '' } = req.body || {}

  if (!String(name).trim() || !String(message).trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
    return res.status(400).json({ error: 'Nama, email yang valid, dan pesan wajib diisi.' })
  }
  if (String(name).length > 100 || String(message).length > 5000 || String(phone).length > 40 || String(email).length > 200) {
    return res.status(400).json({ error: 'Isian terlalu panjang.' })
  }

  const safeName = String(name).replace(/[\r\n]+/g, ' ').slice(0, 60)
  const html = `
    <h2>Pesan baru dari website portofolio</h2>
    <p><b>Nama:</b> ${esc(name)}</p>
    <p><b>Email:</b> ${esc(email)}</p>
    <p><b>Telepon:</b> ${esc(phone) || '-'}</p>
    <p><b>Pesan:</b></p>
    <p style="white-space:pre-wrap">${esc(message)}</p>
  `

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Portofolio <onboarding@resend.dev>',
        to: [to],
        reply_to: String(email),
        subject: `Pesan baru dari ${safeName} (portofolio)`,
        html,
      }),
    })
    if (!r.ok) {
      console.error('Resend error:', r.status, await r.text())
      return res.status(502).json({ error: 'Email gagal dikirim. Coba lagi nanti.' })
    }
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error(err)
    return res.status(502).json({ error: 'Email gagal dikirim. Coba lagi nanti.' })
  }
}
