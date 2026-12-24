// PayTR ödeme başlatma (Cloudflare Pages Function, v15.3) — adres: /api/paytr-token
// Netlify'daki netlify/functions/paytr-token.mjs ile aynı işi yapar; ortam değişkeni adları aynıdır.
const PRICES={"harita":{"ad":"Haritada Görün","fiyat":3000},"vitrin":{"ad":"Tek Sayfa Vitrin","fiyat":6500},"kurumsal":{"ad":"Kurumsal 7 Sayfa","fiyat":14900}};const KDV=20;
// Yil sonu kampanyasi: 31 Aralik 2026 23:59 (Istanbul) dahil Kurumsal 10.000 TL + KDV. Sonra otomatik 14.900.
const KAMPANYA_BITIS=Date.parse("2026-12-31T23:59:59+03:00");
function fiyatlar(){return Date.now()<KAMPANYA_BITIS?{...PRICES,kurumsal:{ad:"Kurumsal 7 Sayfa (Yil sonu kampanyasi)",fiyat:10000}}:PRICES}
const json=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'Content-Type':'application/json'}});
const b64=(bytes)=>{let s='';for(const x of bytes)s+=String.fromCharCode(x);return btoa(s)};
async function hmac(key,msg){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b64(new Uint8Array(await crypto.subtle.sign('HMAC',k,new TextEncoder().encode(msg))))}
export async function onRequestPost({request:req,env,waitUntil}){
 const id=env.PAYTR_MERCHANT_ID,key=env.PAYTR_MERCHANT_KEY,salt=env.PAYTR_MERCHANT_SALT;
 if(!id||!key||!salt)return json({error:'odeme_kapali'},503);
 let b;try{b=await req.json()}catch{return json({error:'gecersiz'},400)}
 const p=fiyatlar()[b.paket];const ad=String(b.ad||'').trim().slice(0,60),tel=String(b.tel||'').trim().slice(0,20),mail=String(b.mail||'').trim().slice(0,100),isl=String(b.isletme||'').trim().slice(0,80);
 if(!p||!ad||!/^[0-9 +()-]{10,20}$/.test(tel)||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail))return json({error:'gecersiz'},400);
 const ip=req.headers.get('CF-Connecting-IP')||(req.headers.get('x-forwarded-for')||'').split(',')[0].trim()||'127.0.0.1';
 const rnd=[...crypto.getRandomValues(new Uint8Array(3))].map(x=>x.toString(16).padStart(2,'0')).join('');
 const oid='AKO'+b.paket+Date.now()+rnd;
 const amount=String(Math.round(p.fiyat*(1+KDV/100)*100));
 const basket=b64(new TextEncoder().encode(JSON.stringify([[p.ad,(amount/100).toFixed(2),1]])));
 const test=env.PAYTR_TEST_MODE==='0'?'0':'1',noI='1',maxI='0',cur='TL';
 const token=await hmac(key,id+ip+oid+mail+amount+basket+noI+maxI+cur+test+salt);
 const site=env.SITE_URL||'https://www.akodijital.com';
 const body=new URLSearchParams({merchant_id:id,user_ip:ip,merchant_oid:oid,email:mail,payment_amount:amount,paytr_token:token,user_basket:basket,debug_on:test==='1'?'1':'0',no_installment:noI,max_installment:maxI,user_name:ad,user_address:isl||'Hatay',user_phone:tel,merchant_ok_url:site+'/tesekkurler.html',merchant_fail_url:site+'/odeme.html?paket='+b.paket+'&hata=1',timeout_limit:'30',currency:cur,test_mode:test,lang:'tr'});
 const r=await fetch('https://www.paytr.com/odeme/api/get-token',{method:'POST',body});const d=await r.json().catch(()=>({}));
 // Siparis kaydi: Cloudflare > Workers & Pages > proje > Deployments > (son yayin) > Functions > Real-time logs
 console.log(JSON.stringify({etiket:'PAYTR-TALEP',siparis:oid,paket:p.ad,tutar_tl:(amount/100).toFixed(2),ad,isletme:isl,telefon:tel,eposta:mail,test_modu:test,paytr_durum:d.status||'yanit_yok',paytr_sebep:d.reason||'',zaman:new Date().toISOString()}));
 const testUyari=test==='1'?`\n\n⚠️ TEST MODU AÇIK — bu ödemeden gerçek para tahsil edilmez.\nCloudflare ortam değişkeni: PAYTR_TEST_MODE=0`:'';
 await notify(env,`Ödeme başlatıldı: ${p.ad}\n${ad} / ${isl}\n${tel} / ${mail}\nTutar: ${(amount/100).toFixed(2)} TL (KDV dahil)\nSipariş: ${oid}${testUyari}`);
 return d.status==='success'?json({token:d.token}):json({error:'paytr',reason:d.reason||''},502);
}
export const onRequestGet=()=>json({error:'yontem'},405);
async function notify(env,t){
 const T=env.TELEGRAM_BOT_TOKEN,C=env.TELEGRAM_CHAT_ID;
 if(!T||!C){console.warn('[PAYTR] Telegram yapilandirilmamis.');return}
 for(let i=1;i<=3;i++){
  try{const r=await fetch(`https://api.telegram.org/bot${T}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:C,text:t})});if(r.ok)return;console.warn('[PAYTR] Telegram '+i+'. deneme basarisiz: HTTP '+r.status)}catch(e){console.warn('[PAYTR] Telegram '+i+'. deneme hata: '+e.message)}
  if(i<3)await new Promise(r=>setTimeout(r,i*400));
 }
 console.error('[PAYTR] Telegram gonderilemedi, kayit yalnizca gunlukte.');
}
