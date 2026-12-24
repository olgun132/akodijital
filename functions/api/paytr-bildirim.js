// PayTR bildirim (callback) ucu (Cloudflare Pages Function, v15.3) — adres: /api/paytr-bildirim
// PayTR panelinde bildirim URL'si: https://www.akodijital.com/api/paytr-bildirim
// PayTR bu adresten düz "OK" bekler; aksi halde bildirimi 24 saat tekrar gönderir.
const gonderilen=new Set();
const b64=(bytes)=>{let s='';for(const x of bytes)s+=String.fromCharCode(x);return btoa(s)};
async function hmac(key,msg){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b64(new Uint8Array(await crypto.subtle.sign('HMAC',k,new TextEncoder().encode(msg))))}
export async function onRequestPost({request:req,env}){
  const key=env.PAYTR_MERCHANT_KEY,salt=env.PAYTR_MERCHANT_SALT;
  if(!key||!salt)return new Response('hata',{status:400});
  const f=new URLSearchParams(await req.text());
  const oid=f.get('merchant_oid')||'',st=f.get('status')||'',amt=f.get('total_amount')||'';
  const h=await hmac(key,oid+salt+st+amt);
  if(h!==f.get('hash')){console.error('[PAYTR] HASH HATALI — istek reddedildi. oid='+oid);return new Response('hash hatali',{status:400})}
  const basarili=st==='success',tutar=(Number(amt)/100).toFixed(2),tekrar=gonderilen.has(oid);gonderilen.add(oid);
  console.log(JSON.stringify({etiket:'PAYTR-KAYIT',siparis:oid,durum:basarili?'ODENDI':'BASARISIZ',tutar_tl:tutar,hata_kodu:f.get('failed_reason_code')||'',hata_mesaji:f.get('failed_reason_msg')||'',odeme_tipi:f.get('payment_type')||'',taksit:f.get('installment_count')||'',test_modu:f.get('test_mode')||'',zaman:new Date().toISOString(),tekrar_bildirim:tekrar}));
  const s=[basarili?'✅ ODEME ALINDI':'❌ Odeme basarisiz',`Siparis: ${oid}`,`Tutar: ${tutar} TL (KDV dahil)`];
  if(f.get('test_mode')==='1')s.push('⚠️ TEST MODU — gercek para tahsil edilmedi');
  if(!basarili&&f.get('failed_reason_msg'))s.push(`Sebep: ${f.get('failed_reason_msg')}`);
  if(f.get('payment_type'))s.push(`Odeme tipi: ${f.get('payment_type')}`);
  if(tekrar)s.push('(PayTR bu bildirimi tekrar gonderdi)');
  if(basarili)s.push('','Musteri bilgileri icin "Odeme baslatildi" mesajinda ayni siparis numarasini ara.');
  await bildir(env,s.join('\n'));
  return new Response('OK',{headers:{'Content-Type':'text/plain'}});
}
export const onRequestGet=()=>new Response('hata',{status:400});
async function bildir(env,metin){
  const T=env.TELEGRAM_BOT_TOKEN,C=env.TELEGRAM_CHAT_ID;
  if(!T||!C){console.warn('[PAYTR] Telegram yapilandirilmamis — yalnizca gunluk kaydi var.');return}
  for(let d=1;d<=3;d++){
    try{const r=await fetch(`https://api.telegram.org/bot${T}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:C,text:metin})});if(r.ok)return;console.warn('[PAYTR] Telegram '+d+'. deneme basarisiz: HTTP '+r.status)}catch(e){console.warn('[PAYTR] Telegram '+d+'. deneme hata: '+e.message)}
    if(d<3)await new Promise(r=>setTimeout(r,d*400));
  }
  console.error('[PAYTR] Telegram 3 denemede de gonderilemedi. Siparis yalnizca gunlukte: '+metin.replace(/\n/g,' | '));
}
