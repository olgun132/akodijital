// PayTR bildirim (callback) ucu — PayTR odeme sonucunu buraya POST eder.
// PayTR'nin bu adresten duz "OK" govdesi beklemesi sarttir; aksi halde
// bildirimi 24 saat boyunca tekrar tekrar gonderir.
import crypto from 'node:crypto';

const gonderilen = new Set(); // ayni ornek icinde tekrar bildirimi isaretlemek icin

export default async (req) => {
  const key  = process.env.PAYTR_MERCHANT_KEY;
  const salt = process.env.PAYTR_MERCHANT_SALT;
  if (req.method !== 'POST' || !key || !salt) return new Response('hata', { status: 400 });

  const f   = new URLSearchParams(await req.text());
  const oid = f.get('merchant_oid') || '';
  const st  = f.get('status') || '';
  const amt = f.get('total_amount') || '';

  // Hash dogrulamasi: istek gercekten PayTR'den mi geliyor?
  const h = crypto.createHmac('sha256', key).update(oid + salt + st + amt).digest('base64');
  if (h !== f.get('hash')) {
    console.error('[PAYTR] HASH HATALI — istek reddedildi. oid=%s', oid);
    return new Response('hash hatali', { status: 400 });
  }

  const basarili = st === 'success';
  const tutar    = (Number(amt) / 100).toFixed(2);
  const tekrar   = gonderilen.has(oid);
  gonderilen.add(oid);

  // 1. KAYIT: Netlify fonksiyon gunlugune yapisal satir.
  // Telegram mesaji kaybolsa bile siparis burada durur.
  // Netlify panel > Logs > Functions icinde "PAYTR-KAYIT" diye arayabilirsin.
  console.log(JSON.stringify({
    etiket: 'PAYTR-KAYIT',
    siparis: oid,
    durum: basarili ? 'ODENDI' : 'BASARISIZ',
    tutar_tl: tutar,
    hata_kodu: f.get('failed_reason_code') || '',
    hata_mesaji: f.get('failed_reason_msg') || '',
    odeme_tipi: f.get('payment_type') || '',
    taksit: f.get('installment_count') || '',
    test_modu: f.get('test_mode') || '',
    zaman: new Date().toISOString(),
    tekrar_bildirim: tekrar
  }));

  // 2. KAYIT: Telegram — 3 denemeli, biri basarisiz olursa diger kanal duruyor.
  const satirlar = [
    basarili ? '✅ ODEME ALINDI' : '❌ Odeme basarisiz',
    `Siparis: ${oid}`,
    `Tutar: ${tutar} TL (KDV dahil)`
  ];
  if (f.get('test_mode') === '1') satirlar.push('⚠️ TEST MODU — gercek para tahsil edilmedi');
  if (!basarili && f.get('failed_reason_msg')) satirlar.push(`Sebep: ${f.get('failed_reason_msg')}`);
  if (f.get('payment_type')) satirlar.push(`Odeme tipi: ${f.get('payment_type')}`);
  if (tekrar) satirlar.push('(PayTR bu bildirimi tekrar gonderdi)');
  if (basarili) satirlar.push('', 'Musteri bilgileri icin "Odeme baslatildi" mesajinda ayni siparis numarasini ara.');

  await bildir(satirlar.join('\n'));

  // PayTR'ye her durumda duz OK don — yoksa bildirimi tekrarlar.
  return new Response('OK', { headers: { 'Content-Type': 'text/plain' } });
};

async function bildir(metin) {
  const T = process.env.TELEGRAM_BOT_TOKEN, C = process.env.TELEGRAM_CHAT_ID;
  if (!T || !C) { console.warn('[PAYTR] Telegram yapilandirilmamis — yalnizca gunluk kaydi var.'); return; }
  for (let deneme = 1; deneme <= 3; deneme++) {
    try {
      const r = await fetch(`https://api.telegram.org/bot${T}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: C, text: metin })
      });
      if (r.ok) return;
      console.warn('[PAYTR] Telegram %d. deneme basarisiz: HTTP %d', deneme, r.status);
    } catch (e) {
      console.warn('[PAYTR] Telegram %d. deneme hata: %s', deneme, e.message);
    }
    if (deneme < 3) await new Promise(r => setTimeout(r, deneme * 400));
  }
  console.error('[PAYTR] Telegram 3 denemede de gonderilemedi. Siparis yalnizca gunlukte: %s', metin.replace(/\n/g, ' | '));
}
