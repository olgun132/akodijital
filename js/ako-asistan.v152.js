/* AKO Dijital — Yapay zekâ asistanı (v15.2)
   Sayfa yüklendikten sonra boşta yüklenir; anahtar yok, istekler /api/asistan üzerinden gider. */
(function(){
if(window.__akoAsistan)return;window.__akoAsistan=1;
var WA='905427217085',TEL='+905427217085';
var BITIS=Date.parse('2026-12-31T23:59:59+03:00');
function kmp(){return Date.now()<BITIS}
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
var SS={};try{SS=window.sessionStorage||{}}catch(e){}
function sget(k){try{return SS.getItem(k)}catch(e){return null}}
function sset(k,v){try{SS.setItem(k,v)}catch(e){}}
function ga(n,p){try{window.gtag&&gtag('event',n,p||{})}catch(e){}}

/* ---------- stil ---------- */
var css='.akoa-b,.akoa-p,.akoa-tz{font-family:Lato,"Lato-fallback",system-ui,sans-serif;-webkit-font-smoothing:antialiased}'+
'.akoa-b{position:fixed;right:22px;bottom:var(--akoa-alt,22px);z-index:10000;width:64px;height:64px;border:0;border-radius:50%;cursor:pointer;padding:0;color:#fff;background:radial-gradient(circle at 30% 25%,#19b3c9 0%,#0a7a8f 38%,#0A4D68 75%,#051923 100%);box-shadow:0 10px 28px rgba(5,25,35,.38),inset 0 1px 0 rgba(255,255,255,.25);display:grid;place-items:center;transition:transform .25s cubic-bezier(.2,.8,.3,1.4),box-shadow .25s;animation:akoaIn .6s cubic-bezier(.2,.8,.3,1.3) both}'+
'.akoa-b:hover{transform:scale(1.07);box-shadow:0 14px 34px rgba(5,25,35,.45)}.akoa-b:focus-visible{outline:3px solid #fbbf24;outline-offset:3px}'+
'.akoa-b svg{width:30px;height:30px;position:relative;z-index:2}.akoa-b .akoa-st{animation:akoaTw 2.4s ease-in-out infinite;transform-origin:center}'+
'.akoa-b::before,.akoa-b::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid rgba(25,179,201,.55);animation:akoaRing 2.8s ease-out infinite}.akoa-b::after{animation-delay:1.4s}'+
'.akoa-dot{position:absolute;top:4px;right:4px;width:13px;height:13px;border-radius:50%;background:#22c55e;border:2px solid #fff;z-index:3}'+
'.akoa-lbl{position:absolute;right:76px;top:50%;transform:translateY(-50%) translateX(8px);white-space:nowrap;background:#051923;color:#fff;font-size:13px;font-weight:700;padding:7px 12px;border-radius:999px;opacity:0;pointer-events:none;transition:.25s;box-shadow:0 6px 18px rgba(0,0,0,.2)}'+
'.akoa-b:hover .akoa-lbl{opacity:1;transform:translateY(-50%)}'+
'.akoa-tz{position:fixed;right:22px;bottom:calc(var(--akoa-alt,22px) + 78px);z-index:10000;max-width:270px;background:#fff;color:#051923;border-radius:16px 16px 4px 16px;padding:13px 34px 13px 15px;font-size:14px;line-height:1.45;box-shadow:0 12px 32px rgba(5,25,35,.22);border:1px solid #e2e8f0;cursor:pointer;animation:akoaUp .45s cubic-bezier(.2,.8,.3,1.2) both}'+
'.akoa-tz b{color:#0A4D68}.akoa-tz button{position:absolute;top:6px;right:6px;width:24px;height:24px;border:0;background:none;color:#55636f;font-size:18px;cursor:pointer;line-height:1}'+
'.akoa-p{position:fixed;right:22px;bottom:var(--akoa-alt,22px);z-index:10001;width:388px;max-width:calc(100vw - 24px);height:min(620px,calc(100vh - 110px));display:flex;flex-direction:column;background:#f5f7fa;border-radius:20px;overflow:hidden;box-shadow:0 24px 60px rgba(5,25,35,.35);animation:akoaUp .32s cubic-bezier(.2,.8,.3,1.15) both}'+
'.akoa-p[hidden]{display:none}'+
'.akoa-h{display:flex;align-items:center;gap:11px;padding:14px 14px 14px 16px;color:#fff;background:linear-gradient(120deg,#051923 0%,#0A4D68 55%,#0a7a8f 100%)}'+
'.akoa-av{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;flex:none;background:radial-gradient(circle at 30% 25%,#19b3c9,#0A4D68);box-shadow:0 0 0 3px rgba(255,255,255,.14)}.akoa-av svg{width:22px;height:22px}'+
'.akoa-h b{display:block;font:800 15.5px Poppins,"Poppins-fallback",sans-serif;letter-spacing:.2px}.akoa-h small{display:flex;align-items:center;gap:6px;font-size:12px;color:#bfe3ea}.akoa-h small i{width:7px;height:7px;border-radius:50%;background:#22c55e;display:inline-block}'+
'.akoa-x{margin-left:auto;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font-size:22px;cursor:pointer;line-height:1}.akoa-x:hover{background:rgba(255,255,255,.22)}'+
'.akoa-l{flex:1;overflow-y:auto;padding:16px 14px 6px;scroll-behavior:smooth;overscroll-behavior:contain}'+
'.akoa-m{max-width:86%;margin:0 0 10px;padding:10px 13px;border-radius:16px;font-size:14.5px;line-height:1.5;white-space:pre-line;word-wrap:break-word;animation:akoaFade .25s ease both}'+
'.akoa-m.a{background:#fff;color:#1b2a33;border:1px solid #e2e8f0;border-bottom-left-radius:5px}.akoa-m.u{margin-left:auto;background:#0A4D68;color:#fff;border-bottom-right-radius:5px}'+
'.akoa-m a{color:#0a7a8f;font-weight:700}.akoa-m.u a{color:#fff}.akoa-m b{color:#0A4D68}.akoa-m.u b{color:#fff}'+
'.akoa-kmp{display:block;margin-top:8px;padding:9px 11px;border-radius:12px;background:linear-gradient(120deg,#fff7e0,#ffefc2);border:1px solid #f5d27a;color:#5b4300;font-size:13.5px}'+
'.akoa-t{display:inline-flex;gap:4px;padding:12px 14px;margin:0 0 10px;background:#fff;border:1px solid #e2e8f0;border-radius:16px;border-bottom-left-radius:5px}.akoa-t i{width:7px;height:7px;border-radius:50%;background:#0a7a8f;animation:akoaDot 1s infinite}.akoa-t i:nth-child(2){animation-delay:.15s}.akoa-t i:nth-child(3){animation-delay:.3s}'+
'.akoa-c{display:flex;flex-wrap:wrap;gap:7px;padding:4px 14px 10px}.akoa-c button,.akoa-c a{border:1.5px solid #0A4D68;background:#fff;color:#0A4D68;border-radius:999px;padding:7px 12px;font:700 13px Lato,sans-serif;cursor:pointer;text-decoration:none;transition:.15s}.akoa-c button:hover,.akoa-c a:hover{background:#0A4D68;color:#fff}'+
'.akoa-c .wa{border-color:#128c4a;background:#128c4a;color:#fff}.akoa-c .wa:hover{background:#0e7a40}'+
'.akoa-f{display:flex;gap:8px;padding:10px 12px;background:#fff;border-top:1px solid #e2e8f0}.akoa-f input{flex:1;min-width:0;border:1.5px solid #dbe6ec;border-radius:999px;padding:11px 15px;font:15px Lato,sans-serif;color:#051923;outline:0}.akoa-f input:focus{border-color:#0a7a8f}'+
'.akoa-f button{width:44px;height:44px;flex:none;border:0;border-radius:50%;background:#0A4D68;color:#fff;cursor:pointer;display:grid;place-items:center}.akoa-f button:hover{background:#0a7a8f}.akoa-f svg{width:20px;height:20px}'+
'.akoa-n{padding:0 14px 9px;background:#fff;font-size:11px;color:#6b7a85;text-align:center}'+
'@keyframes akoaIn{from{opacity:0;transform:scale(.4) rotate(-30deg)}to{opacity:1;transform:none}}@keyframes akoaUp{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}@keyframes akoaFade{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}'+
'@keyframes akoaRing{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.7);opacity:0}}@keyframes akoaTw{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.82) rotate(18deg)}}@keyframes akoaDot{0%,60%,100%{opacity:.3;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}'+
'@media(max-width:768px){.akoa-b{right:14px;width:58px;height:58px}.akoa-lbl{display:none}.akoa-tz{right:14px;max-width:calc(100vw - 100px)}.akoa-p{right:8px;left:8px;width:auto;max-width:none;height:min(78vh,calc(100vh - var(--akoa-alt,22px) - 20px));border-radius:18px}.akoa-f input{font-size:16px}}'+
'@media(prefers-reduced-motion:reduce){.akoa-b,.akoa-b::before,.akoa-b::after,.akoa-b .akoa-st,.akoa-tz,.akoa-p,.akoa-m,.akoa-t i{animation:none!important}.akoa-b::before,.akoa-b::after{display:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* mobil alt çubuğun üstünde dursun */
function altAyarla(){var bar=document.querySelector('.ako-bar,.m-cta'),h=22;
 [].forEach.call(document.querySelectorAll('.ako-bar,.m-cta'),function(x){var cs=getComputedStyle(x);if(cs.display!=='none'&&cs.position==='fixed'){var r=x.getBoundingClientRect();if(r.top>innerHeight/2)h=Math.max(h,Math.round(innerHeight-r.top)+14)}});
 document.documentElement.style.setProperty('--akoa-alt',h+'px')}
altAyarla();addEventListener('resize',altAyarla,{passive:true});

var IKON='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5v-8z" fill="currentColor" opacity=".95"/><path class="akoa-st" d="M12 6.2l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z" fill="#0A4D68"/><circle cx="16.3" cy="12" r=".9" fill="#0A4D68"/><circle cx="7.9" cy="12.3" r=".7" fill="#0A4D68"/></svg>';

var btn=document.createElement('button');btn.type='button';btn.className='akoa-b';
btn.setAttribute('aria-label','AKO Dijital yapay zekâ asistanıyla konuşun');
btn.innerHTML=IKON+'<span class="akoa-dot" aria-hidden="true"></span><span class="akoa-lbl">Yapay zekâ asistanına sorun</span>';
document.body.appendChild(btn);

var p=document.createElement('div');p.className='akoa-p';p.hidden=true;
p.setAttribute('role','dialog');p.setAttribute('aria-label','AKO Dijital yapay zekâ asistanı');
p.innerHTML='<div class="akoa-h"><div class="akoa-av">'+IKON+'</div><div><b>AKO Asistan</b><small><i></i>Yapay zekâ · anında yanıt</small></div><button class="akoa-x" type="button" aria-label="Kapat">&times;</button></div>'+
'<div class="akoa-l" aria-live="polite"></div><div class="akoa-c"></div>'+
'<form class="akoa-f" autocomplete="off"><input type="text" maxlength="600" placeholder="Sorunuzu yazın…" aria-label="Mesajınız"><button type="submit" aria-label="Gönder"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.6 21 12 3.4 3.4l.1 6.7L15 12 3.5 13.9z"/></svg></button></form>'+
'<div class="akoa-n">Yapay zekâ yanıtları bilgi amaçlıdır; kesin teklif yazılı verilir. Mesajlar yanıt için Google Gemini\'ye iletilir, kişisel bilgi paylaşmayın.</div>';
document.body.appendChild(p);
var L=p.querySelector('.akoa-l'),C=p.querySelector('.akoa-c'),F=p.querySelector('form'),I=F.querySelector('input');

/* ---------- yardımcılar ---------- */
function esc(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML}
function nrm(s){return (s||'').toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
var kayit=[];try{kayit=JSON.parse(sget('akoa-k')||'[]')}catch(e){kayit=[]}
var gecmis=[];try{gecmis=JSON.parse(sget('akoa-g')||'[]')}catch(e){gecmis=[]}
function sakla(){sset('akoa-k',JSON.stringify(kayit.slice(-30)));sset('akoa-g',JSON.stringify(gecmis.slice(-8)))}
function say(h,c,nosave){var d=document.createElement('div');d.className='akoa-m '+(c||'a');d.innerHTML=h;L.appendChild(d);L.scrollTop=L.scrollHeight;if(!nosave){kayit.push({c:c||'a',h:h});sakla()}return d}
function yaziyor(){var d=document.createElement('div');d.className='akoa-t';d.innerHTML='<i></i><i></i><i></i>';L.appendChild(d);L.scrollTop=L.scrollHeight;return d}
var sonChips=[];
function chips(a){sonChips=a||[];C.innerHTML='';sonChips.forEach(function(c){var b;
 if(c.u){b=document.createElement('a');b.href=c.u;if(c.dis){b.target='_blank';b.rel='noopener'}}else{b=document.createElement('button');b.type='button'}
 b.textContent=c.t;if(c.wa)b.className='wa';
 b.onclick=function(e){if(c.f){say(esc(c.t),'u');C.innerHTML='';sonChips=[];c.f()}if(c.ga)ga(c.ga.n,c.ga.p)};C.appendChild(b)})}
function bot(h,ch,ms){var d=yaziyor();setTimeout(function(){d.remove();say(h);chips(ch)},RM?0:(ms||450))}

var FIY='<a href="/fiyatlandirma.html">Fiyat listesini görün →</a>';
function kmpKutu(){return kmp()?'<span class="akoa-kmp">🎁 <b>Yıl sonu kampanyası:</b> Kurumsal 7 Sayfa site 31 Aralık 23:59\'a kadar <s>14.900 ₺</s> yerine <b>10.000 ₺</b> (KDV hariç). Yapay zekâ asistanı ve 1.000 ₺\'lik Meta reklamı hediye. 1 Ocak\'tan itibaren 19.900 ₺.</span>':''}
function waLink(m){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(m||'Merhaba, AKO Dijital sitesindeki asistandan yazıyorum. Bilgi almak istiyorum.')}
function gorusChips(m){return [{t:'WhatsApp\'tan yaz',u:waLink(m),dis:1,wa:1,ga:{n:'generate_lead',p:{method:'asistan_whatsapp'}}},{t:'Hemen ara',u:'tel:'+TEL,ga:{n:'generate_lead',p:{method:'asistan_telefon'}}},{t:'Bilgilerimi bırakayım',f:talep}]}

/* ---------- akışlar ---------- */
function fiyatlar(){bot('Fiyatlarımız sitede açık (başlangıç fiyatı, KDV hariç):\n• <b>Haritada Görün:</b> 3.000 ₺, Google İşletme Profili\n• <b>Tek Sayfa Vitrin:</b> 6.500 ₺ (ilk 5 müşteriye)\n• <b>Kurumsal 7 Sayfa:</b> '+(kmp()?'<s>14.900 ₺</s> <b>10.000 ₺</b> (31 Aralık\'a kadar)':'14.900 ₺\'den')+'\n• <b>Profesyonel:</b> 35.000 ₺\'den, yönetim panelli\n• <b>Elit:</b> teklife göre\nPeşin ödemek istemezseniz aylık model de var: kurulum 2.500 ₺ + 12 ay × 1.000 ₺.\n'+FIY,
 [{t:'Bana hangi paket uygun?',f:sihirbaz},{t:'Yıl sonu kampanyası',f:kampanya}].filter(function(x){return kmp()||x.f!==kampanya}).concat([{t:'Yetkiliyle görüşmek istiyorum',f:gorus}]))}
function kampanya(){if(!kmp()){fiyatlar();return}
 bot('Yıl sonuna özel: <b>Kurumsal 7 Sayfa</b> site 31 Aralık 23:59\'a kadar <s>14.900 ₺</s> yerine <b>10.000 ₺</b> (KDV hariç).\n\nPakette 7 sayfaya kadar özel tasarım, blog altyapısı, Google İşletme Profili kurulumu, Search Console ve Analytics, ilk yıl barındırma ve SSL var. Ayrıca sitenize <b>yapay zekâ asistanı</b> ve <b>1.000 ₺\'lik Meta reklamı hediye</b>. Teslim 1–5 gün.\n\n1 Ocak\'tan itibaren bu paketin fiyatı 19.900 ₺ olacak.',
 gorusChips('Merhaba, yıl sonu kampanyasındaki 10.000 TL\'lik Kurumsal 7 Sayfa paketi hakkında bilgi almak istiyorum.'))}
function harita(){bot('Sitesi olmadan Google Haritalar\'da çıkmak mümkün. <b>Haritada Görün</b> paketi 3.000 ₺ tek seferlik (KDV hariç): profil kurulumu ve doğrulama, doğru kategori ve saatler, telefon ve WhatsApp butonları, yorum bağlantısı ve QR kod, 1 ay takip. Teslim 2–3 iş günü.\n\nİleride site yaptırırsanız bu 3.000 ₺ paketinizden düşülür.',
 gorusChips('Merhaba, Google Haritalar kaydı (Haritada Görün paketi) hakkında bilgi almak istiyorum.'))}
function reklam(){bot('Instagram ve Facebook (Meta) reklamlarında reklam yöneticisi kurulumu, konum ve kitle hedefleme, WhatsApp mesaj kampanyaları, görsel ve metin hazırlığını biz yapıyoruz. Google Ads yönetimi aylık 2.500 ₺\'den başlar; reklam bütçesi ayrıdır ve doğrudan Google ya da Meta\'ya ödenir.\n\nKurumsal, Profesyonel ve Elit paketlerde <b>1.000 ₺\'lik Meta reklamı hediye</b>.',
 gorusChips('Merhaba, reklam yönetimi hakkında bilgi almak istiyorum.'))}
function asistanBilgi(){bot('Şu an konuştuğunuz asistanın benzerini sizin sitenize de kuruyoruz: müşterilerinizin sorularını gece gündüz yanıtlar ve onları WhatsApp\'a yönlendirir.\n\nKurumsal, Profesyonel ve Elit paketlerde <b>dahil</b>. Diğer paketlere eklemek için kapsamı görüşmede netleştiriyoruz.',
 gorusChips('Merhaba, siteme yapay zekâ asistanı kurdurmak istiyorum.'))}
var sih={};
function sihirbaz(){sih={};bot('Birkaç soruyla size uygun paketi bulalım. İşletmeniz için ne istiyorsunuz?',[
 {t:'Sadece Google\'da görünmek',f:function(){oner('harita')}},
 {t:'Tek sayfalık tanıtım sitesi',f:function(){oner('vitrin')}},
 {t:'Birkaç sayfalı kurumsal site',f:sih2},
 {t:'Her şey bana özel kurulsun',f:function(){oner('elit')}}])}
function sih2(){bot('Siteyi kendiniz güncellemek, düzenli blog veya içerik eklemek ister misiniz?',[
 {t:'Evet, kendim güncellemek istiyorum',f:function(){oner('profesyonel')}},
 {t:'Hayır, 7 sayfa yeterli',f:function(){oner('kurumsal')}}])}
function oner(k){var M={
 harita:'Size <b>Haritada Görün</b> paketi uygun görünüyor: 3.000 ₺ tek seferlik, 2–3 iş gününde Google Haritalar\'da ve aramada çıkarsınız.',
 vitrin:'Size <b>Tek Sayfa Vitrin</b> uygun görünüyor: 6.500 ₺ (ilk 5 müşteriye), telefonda hızlı açılan tek sayfa site ve Google İşletme Profili, 1–3 iş gününde.',
 kurumsal:'Size <b>Kurumsal 7 Sayfa</b> uygun görünüyor: 7 sayfaya kadar özel tasarım, blog altyapısı, yapay zekâ asistanı ve 1.000 ₺\'lik Meta reklamı hediye, 1–5 günde teslim. '+(kmp()?'31 Aralık\'a kadar <s>14.900 ₺</s> yerine <b>10.000 ₺</b>.':'14.900 ₺\'den başlar.'),
 profesyonel:'Size <b>Profesyonel</b> paket uygun görünüyor: 7–15 sayfa, içeriği kendiniz güncellediğiniz yönetim paneli, içerik yazımı, yapay zekâ asistanı ve 1.000 ₺\'lik Meta reklamı hediye. 35.000 ₺\'den başlar.',
 elit:'Size <b>Elit</b> paket uygun görünüyor: tasarım, panel, içerik, yerel SEO, reklam kurulumu, yapay zekâ asistanı ve aylık bakım bir arada. Fiyatı ihtiyacınıza göre teklifle belirlenir.'};
 bot(M[k]+' Karar sizin; isterseniz Hüseyin Bey kapsamı birlikte netleştirsin.\n(Fiyatlar KDV hariçtir.)',gorusChips('Merhaba, asistan bana '+({harita:'Haritada Görün',vitrin:'Tek Sayfa Vitrin',kurumsal:'Kurumsal 7 Sayfa',profesyonel:'Profesyonel',elit:'Elit'})[k]+' paketini önerdi. Bilgi almak istiyorum.'))}
function gorus(){bot('Hüseyin Bey hafta içi 09:00–18:00 arası dönüyor. Size en kolay yol hangisi?',gorusChips())}

/* talep: ad, işletme, ihtiyaç → hazır WhatsApp mesajı */
var tl={adim:0};
function talep(){tl={adim:1};bot('Memnuniyetle. Size nasıl hitap edelim? <b>Adınızı</b> yazar mısınız?');setTimeout(function(){I.focus()},300)}
function talepAdim(q){
 if(tl.adim===1){tl.ad=q;tl.adim=2;bot('Teşekkürler '+esc(q.split(' ')[0])+'. <b>İşletmenizin adı ve ilçesi</b> nedir?');return true}
 if(tl.adim===2){tl.isl=q;tl.adim=3;bot('Son olarak <b>ne istediğinizi</b> birkaç kelimeyle yazar mısınız? (yeni site, Google Haritalar, reklam gibi)');return true}
 if(tl.adim===3){tl.not=q;tl.adim=0;
  var m='Merhaba, AKO Dijital sitesindeki asistandan yazıyorum.\n\nAd: '+tl.ad+'\nİşletme: '+tl.isl+'\nTalep: '+tl.not;
  bot('Hazır ✔️ Bilgilerinizi WhatsApp mesajına yazdım; aşağıdaki butona dokunup göndermeniz yeterli. Hüseyin Bey size buradan dönecek.',
   [{t:'WhatsApp\'tan gönder',u:waLink(m),dis:1,wa:1,ga:{n:'generate_lead',p:{method:'asistan_talep'}}},{t:'Hemen ara',u:'tel:'+TEL,ga:{n:'generate_lead',p:{method:'asistan_telefon'}}}]);return true}
 return false}

var KOK=function(){return [
 {t:'Fiyatları öğrenmek istiyorum',f:fiyatlar},
 kmp()?{t:'🎁 Yıl sonu kampanyası',f:kampanya}:null,
 {t:'Bana hangi paket uygun?',f:sihirbaz},
 {t:'Google Haritalar\'da çıkmak',f:harita},
 {t:'Reklam yönetimi',f:reklam},
 {t:'Yetkiliyle görüşmek',f:gorus}].filter(Boolean)};

/* ---------- yedek kalıp motoru (yapay zekâ yanıt vermezse) ---------- */
function kalip(q){var n=nrm(q);
 if(/(kampanya|indirim|10 ?000|on bin|y[ıi]l sonu|aral[ıi]k)/.test(n)){kampanya();return}
 if(/(harita|google i[şs]letme|i[şs]letme profil|konum)/.test(n)){harita();return}
 if(/(reklam|instagram|facebook|meta|ads)/.test(n)){reklam();return}
 if(/(asistan|yapay zek|chatbot|bot)/.test(n)){asistanBilgi();return}
 if(/(hangi paket|uygun paket|ne [öo]nerirsin|karar veremed)/.test(n)){sihirbaz();return}
 if(/(kdv|fatura)/.test(n)){bot('Fiyatlar KDV hariçtir. Ödeme ekranında %20 KDV eklenmiş toplamı görürsünüz ve fatura kesilir.',KOK());return}
 if(/(s[üu]re|teslim|ka[çc] g[üu]n|ne zaman)/.test(n)){bot('Teslim süreleri: Haritada Görün 2–3 iş günü, Tek Sayfa Vitrin 1–3 iş günü, Kurumsal 1–5 gün, Profesyonel 3–5 gün, Elit 1–2 hafta. Süre, içerik ve fotoğrafların bize ulaşmasına da bağlı.',gorusChips());return}
 if(/(garanti|iade|iptal|be[ğg]enmez)/.test(n)){bot('Teslimden sonra 14 gün ücretsiz düzeltme hakkınız var. İşe başlamadan iptal ederseniz ödemenin tamamı iade edilir.',KOK());return}
 if(/(alan ad[ıi]|domain|hosting|bar[ıi]nd[ıi]rma|ssl)/.test(n)){bot('Site paketlerinde ilk yıl barındırma ve SSL dahildir. Alan adının (.com, .com.tr) yıllık ücreti ayrıdır ve sipariş sırasında netleşir.',KOK());return}
 if(/(fiyat|ka[çc] para|ne kadar|[üu]cret|tutar|paket|taksit|ayl[ıi]k)/.test(n)){fiyatlar();return}
 if(/(h[ıi]z|pagespeed|wordpress|statik|g[üu]venlik)/.test(n)){bot('Sitelerimizi statik HTML ile kuruyoruz: çok hızlı açılır, WordPress\'teki eklenti ve güvenlik güncellemesi derdi yoktur. Her projede Google PageSpeed 100/100 hedefliyoruz; skoru pagespeed.web.dev\'de siz de ölçebilirsiniz.',KOK());return}
 if(/(seo|google da [çc][ıi]k|s[ıi]ralama|arama)/.test(n)){bot('Aylık SEO yönetimi 3.000 ₺\'den başlar; sonuçlar genelde birkaç ayda oturduğu için en az 3 ay öneriyoruz. Google\'da belirli bir sıra sözü vermiyoruz, yaptığımız işi aylık raporla gösteriyoruz.',gorusChips());return}
 if(/(adres|nerede|neredesiniz|ofis|saat|a[çc][ıi]k m)/.test(n)){bot('Payas merkezliyiz: Cumhuriyet Mah. Sondurak Cad. Kömür Sok. No: 2. Hafta içi 09:00–18:00 çalışıyoruz; tüm Hatay\'da yüz yüze, Türkiye genelinde uzaktan hizmet veriyoruz.',gorusChips());return}
 if(/(telefon|numara|ileti[şs]im|ara|ula[şs]|whatsapp)/.test(n)){gorus();return}
 if(/(merhaba|selam|iyi g[üu]nler|kolay gelsin)/.test(n)){bot('Merhaba, hoş geldiniz. Size nasıl yardımcı olabilirim?',KOK());return}
 bot('Bunu tam yanıtlayamadım. Web sitesi, Google Haritalar kaydı ve reklam konularında yardımcı olabiliyorum. İsterseniz sorunuzu Hüseyin Bey\'e iletelim, size doğrudan dönsün.',[{t:'Yetkiliyle görüşmek',f:gorus}].concat(KOK().slice(0,3)))}

/* ---------- yapay zekâ ---------- */
var SAYFA={fiyatlandirma:['Fiyat listesi','/fiyatlandirma.html'],hizmetlerimiz:['Hizmetlerimiz','/hizmetlerimiz.html'],portfolyo:['Örnek işler','/portfolyo.html'],iletisim:['İletişim formu','/iletisim.html'],'google-haritada-cikmak':['Google Haritalar rehberi','/google-haritada-cikmak.html'],blog:['Blog','/blog.html']};
var hata=0,bekle=0;
function apiAcik(){if(hata<3)return true;if(Date.now()>bekle){hata=0;return true}return false}
function isle(t){var talepVar=false,linkler=[];
 t=t.replace(/\[talep\]/gi,function(){talepVar=true;return ''});
 t=t.replace(/\[sayfa:([a-z\-]+)\]/gi,function(m,k){if(SAYFA[k]&&linkler.indexOf(k)<0)linkler.push(k);return ''});
 t=esc(t.trim()).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^\s*[\*\-]\s+/gm,'• ').replace(/\*/g,'');
 return {h:t,talep:talepVar,l:linkler}}
function apiSor(q){var d=yaziyor();gecmis.push({rol:'user',m:q});gecmis=gecmis.slice(-8);
 var ctl=('AbortController'in window)?new AbortController():null,sure=setTimeout(function(){ctl&&ctl.abort()},20000);
 fetch('/api/asistan',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({gecmis:gecmis}),signal:ctl?ctl.signal:undefined})
 .then(function(r){if(!r.ok)throw 0;return r.json()})
 .then(function(j){clearTimeout(sure);d.remove();if(!j||!j.text)throw 0;hata=0;
  gecmis.push({rol:'model',m:j.text});sakla();
  var o=isle(j.text);say(o.h||'…');
  var ch=o.l.map(function(k){return {t:SAYFA[k][0]+' →',u:SAYFA[k][1]}});
  chips(o.talep?gorusChips().concat(ch):ch.concat([{t:'Yetkiliyle görüşmek',f:gorus}]))})
 .catch(function(){clearTimeout(sure);d.remove();hata++;if(hata>=3)bekle=Date.now()+90000;gecmis.pop();sakla();kalip(q)})}

function eslesen(q){var n=nrm(q);if(!n)return null;for(var i=0;i<sonChips.length;i++){if(sonChips[i].f&&nrm(sonChips[i].t)===n)return sonChips[i]}return null}
F.onsubmit=function(e){e.preventDefault();var v=I.value.trim().slice(0,600);if(!v)return;
 say(esc(v),'u');I.value='';C.innerHTML='';ga('asistan_mesaj');
 if(tl.adim&&talepAdim(v))return;
 var c=eslesen(v);if(c){sonChips=[];c.f();return}
 if(apiAcik()){apiSor(v);return}kalip(v)};

/* ---------- aç / kapa ---------- */
var tz=null,acildi=false;
function tzKapa(){if(tz){tz.remove();tz=null}sset('akoa-tz','1')}
function ac(){tzKapa();p.hidden=false;btn.style.display='none';btn.setAttribute('aria-expanded','true');
 if(!acildi){acildi=true;ga('asistan_acildi');
  if(kayit.length){kayit.forEach(function(x){say(x.h,x.c,true)});chips(KOK())}
  else bot('Merhaba 👋 Ben <b>AKO Asistan</b>, AKO Dijital\'in yapay zekâ asistanıyım.\n\nWeb sitesi, Google Haritalar kaydı ya da reklam için aklınızdaki soruyu yazabilir veya aşağıdan seçebilirsiniz.'+kmpKutu(),KOK(),300)}
 setTimeout(function(){if(innerWidth>768)I.focus()},150)}
function kapa(){p.hidden=true;btn.style.display='grid';btn.setAttribute('aria-expanded','false');btn.focus()}
btn.onclick=ac;p.querySelector('.akoa-x').onclick=kapa;
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden)kapa()});

/* kısa davet balonu: oturumda bir kez */
if(!sget('akoa-tz')&&!/odeme|tesekkurler/.test(location.pathname)){setTimeout(function(){if(acildi||!p.hidden)return;
 tz=document.createElement('div');tz.className='akoa-tz';tz.setAttribute('role','status');
 tz.innerHTML=(kmp()?'🎁 <b>Yıl sonu kampanyası</b> devam ediyor. ':'👋 ')+'Siteniz için fiyat, süre veya paket sorunuz mu var? <b>Hemen yanıtlayayım.</b><button type="button" aria-label="Kapat">&times;</button>';
 tz.onclick=function(e){if(e.target.tagName==='BUTTON'){e.stopPropagation();tzKapa();return}ac()};
 document.body.appendChild(tz)},6000)}
})();
