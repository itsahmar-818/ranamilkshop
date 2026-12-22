/*!
 * Rana Ahmad Milk Shop - website chat helper
 * Lagane ka tareeqa: is file ko website ke folder mein rakhein aur
 * index.html mein </body> se pehle yeh line likh dein:
 *   <script src="rams-chat.js" defer></script>
 *
 * Rate, number ya timing badalni ho to neeche CONFIG mein badal dein.
 */
(function () {
  'use strict';
  if (window.RamsChat) return;

  /* ------------------------------------------------------------------ */
  /* CONFIG: sirf yeh hissa badalna hai                                  */
  /* ------------------------------------------------------------------ */
  var CONFIG = {
    nameUr: 'رانا احمد ملک شاپ',
    nameRo: 'Rana Ahmad Milk Shop',
    whatsapp: '923261970055',                 // order isi number par jayega (92 ke saath, + ke baghair)
    phones: ['0323 6717478'],                // call sirf is number par (0326 sirf WhatsApp AI)
    hours: [[6, 11], [17, 22]],               // subah 6-11, shaam 5-10 (Pakistan time)
    defaultLang: 'ur',                        // 'ur' = Urdu, 'ro' = Roman Urdu
    side: 'right',                            // 'right' ya 'left'
    offsetBottom: 20,                         // button neeche se kitna upar ho (px)
    avoid: [['#fab', 'show'], ['#mbar', 'show']], // website ke apne neeche wale button: chat ka button in ke upar chala jata hai
    theme: 'auto',                            // 'auto' = website ke light/dark ke saath, ya 'light' / 'dark'
    followSiteLang: true,                     // website Urdu ho to chat bhi Urdu
    logoUrl: 'https://ranaahmadmilk.shop/img/logo-96.webp', // chat ke upar shop ka logo
    teaser: true,                             // chhota sa salam wala bubble
    aiEndpoint: 'https://n8n.ranaahmadmilk.shop/webhook/rams-web-chat', // asli AI (n8n + Gemini). Khali ho ya na chale to neeche wale tayyar jawab
    products: [
      { id: 'milk',   ur: 'تازہ دودھ',          ro: 'Doodh',                 price: 230,  unit: 'l',  step: 0.5 },
      { id: 'dahi',   ur: 'دہی',                ro: 'Dahi',                  price: 250,  unit: 'kg', step: 0.5 },
      { id: 'cream',  ur: 'تازہ کریم',          ro: 'Cream (Malai)',         price: 1500, unit: 'kg', step: 0.25 },
      { id: 'ghee',   ur: 'دیسی گھی',           ro: 'Desi ghee',             price: 3000, unit: 'kg', step: 0.5 },
      { id: 'aata',   ur: 'گندم کا آٹا',        ro: 'Gandum ka aata',        price: 170,  unit: 'kg', step: 1 },
      { id: 'makhan', ur: 'مکھن',               ro: 'Makhan',                price: 2500, unit: 'kg', step: 0.25 },
      { id: 'khoya',  ur: 'کھویا',              ro: 'Khoya',                 price: 1100, unit: 'kg', step: 0.25 }
    ]
  };
  (function (o) { if (o) for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) CONFIG[k] = o[k]; })(window.RAMS_CHAT_CONFIG);

  /* ------------------------------------------------------------------ */
  /* Text (Urdu aur Roman dono)                                          */
  /* ------------------------------------------------------------------ */
  var T = {
    hello:   { ur: 'السلام علیکم! میں {shop} کا AI مددگار ہوں۔ ریٹ پوچھیں، آرڈر لکھوائیں یا کوئی بھی سوال کریں۔',
               ro: 'Assalam o Alaikum! Main {shop} ka AI madadgar hoon. Rate poochein, order likhwayein ya koi bhi sawal karein.' },
    teaser:  { ur: 'السلام علیکم! ریٹ یا آرڈر، یہاں پوچھ لیں۔', ro: 'Assalam o Alaikum! Rate ya order, yahan pooch lein.' },
    ph:      { ur: 'سوال لکھیں یا آرڈر بتائیں', ro: 'Sawal likhein ya order batayein' },
    phName:  { ur: 'اپنا نام لکھیں', ro: 'Apna naam likhein' },
    phAddr:  { ur: 'پتہ یا علاقہ لکھیں', ro: 'Pata ya ilaqa likhein' },
    send:    { ur: 'بھیجیں', ro: 'Bhejein' },
    close:   { ur: 'بند کریں', ro: 'Band karein' },
    openLbl: { ur: 'دکان سے بات کریں', ro: 'Dukaan se baat karein' },
    langBtn: { ur: 'Roman', ro: 'اردو' },

    cRates:  { ur: 'ریٹ لسٹ', ro: 'Rate list' },
    cOrder:  { ur: 'آرڈر کریں', ro: 'Order karein' },
    cDeliv:  { ur: 'ہوم ڈیلیوری', ro: 'Home delivery' },
    cTime:   { ur: 'ٹائمنگ', ro: 'Timing' },
    cLoc:    { ur: 'دکان کا پتہ', ro: 'Dukaan ka pata' },
    cBulk:   { ur: 'شادی یا تقریب کا آرڈر', ro: 'Shaadi ya function ka order' },
    cHuman:  { ur: 'واٹس ایپ پر بات کریں', ro: 'WhatsApp par baat karein' },
    cCancel: { ur: 'آرڈر چھوڑ دیں', ro: 'Order chhor dein' },
    cPickup: { ur: 'خود دکان سے لوں گا', ro: 'Khud dukaan se loon ga' },
    cSaved:  { ur: 'وہی پتہ: {a}', ro: 'Wohi pata: {a}' },

    ratesT:  { ur: 'آج کے ریٹ', ro: 'Aaj ke rate' },
    ratesN:  { ur: 'جو چیز چاہیے اس کے آگے + دبائیں۔', ro: 'Jo cheez chahiye us ke aage + dabayein.' },
    per:     { ur: '{p} روپے فی {u}', ro: 'Rs {p} / {u}' },
    amt:     { ur: '{p} روپے', ro: 'Rs {p}' },
    add:     { ur: '{n} آرڈر میں شامل کریں', ro: '{n} order mein shamil karein' },
    less:    { ur: 'کم کریں', ro: 'Kam karein' },
    more:    { ur: 'زیادہ کریں', ro: 'Zyada karein' },
    items:   { ur: '{n} چیزیں', ro: '{n} cheezein' },
    item1:   { ur: '1 چیز', ro: '1 cheez' },
    sendOrd: { ur: 'آرڈر بھیجیں', ro: 'Order bhejein' },

    added:   { ur: 'آرڈر میں لکھ دیا: {x}۔ کچھ اور چاہیے؟', ro: 'Order mein likh diya: {x}. Kuch aur chahiye?' },
    onePrice:{ ur: '{n} کا ریٹ {p} ہے۔', ro: '{n} ka rate {p} hai.' },
    calc:    { ur: 'حساب یہ بنتا ہے:', ro: 'Hisaab yeh banta hai:' },
    total:   { ur: 'کل', ro: 'Total' },

    empty:   { ur: 'ابھی آرڈر میں کوئی چیز نہیں۔ نیچے سے چیزیں چن لیں۔', ro: 'Abhi order mein koi cheez nahi. Neeche se cheezein chun lein.' },
    askName: { ur: 'آرڈر کس نام سے لکھوں؟', ro: 'Order kis naam se likhoon?' },
    askAddr: { ur: 'شکریہ {n}۔ ڈیلیوری کا پتہ یا علاقہ لکھ دیں۔', ro: 'Shukria {n}. Delivery ka pata ya ilaqa likh dein.' },
    sumT:    { ur: 'آپ کا آرڈر', ro: 'Aap ka order' },
    sumName: { ur: 'نام', ro: 'Naam' },
    sumAddr: { ur: 'پتہ', ro: 'Pata' },
    pickup:  { ur: 'خود دکان سے لیں گے', ro: 'Khud dukaan se lenge' },
    sumN:    { ur: 'یہ بٹن دبائیں، آرڈر واٹس ایپ پر چلا جائے گا۔ ہم وہیں کنفرم کریں گے۔',
               ro: 'Yeh button dabayein, order WhatsApp par chala jayega. Hum wahin confirm karenge.' },
    waOrder: { ur: 'واٹس ایپ پر آرڈر بھیجیں', ro: 'WhatsApp par order bhejein' },
    sent:    { ur: 'واٹس ایپ کھل گیا ہے۔ وہاں بھیجنے والا بٹن دبا دیں، آرڈر ہمیں مل جائے گا۔',
               ro: 'WhatsApp khul gaya hai. Wahan send ka button daba dein, order humein mil jayega.' },
    cancel:  { ur: 'ٹھیک ہے۔ جب چاہیں دوبارہ آرڈر بھیج سکتے ہیں۔', ro: 'Theek hai. Jab chahein dobara order bhej sakte hain.' },
    waHead:  { ur: 'السلام علیکم، ویب سائٹ سے آرڈر:', ro: 'Assalam o Alaikum, website se order:' },

    deliv:   { ur: 'جی، دکان کے قریب ان علاقوں میں گھر تک ڈیلیوری ہوتی ہے: غلہ منڈی، سنٹرل جیل، کوکا کولا فیکٹری، چوک شاہ عباس، وہاڑی روڈ، ممتاز آباد، قاسم پور کالونی، ہاشمی کینال، سبزواری، شاہ شمس، پیپلز کالونی، رنگیل پور، لکڑ منڈی، چوک شہیداں، ڈیرہ اڈا، نواں شہر، کینٹ، ایس پی چوک، شاہین مارکیٹ، مال ویو ہومز۔ کسی اور علاقے کے لیے پہلے واٹس ایپ پر پوچھ لیں۔ آرڈر کے ساتھ اپنا علاقہ لکھ دیں، ہم بتا دیں گے کہ کب پہنچ سکتی ہے۔',
               ro: 'Ji, dukaan ke qareeb in ilaqon mein ghar tak delivery hoti hai: Ghalla Mandi, Central Jail, Coca-Cola Factory, Chowk Shah Abbas, Vehari Road, Mumtazabad, Qasimpur Colony, Hashmi Canal, Sabzwari, Shah Shams, Peoples Colony, Rangeel Pur, Lakar Mandi, Chowk Shaheedan, Dera Adda, Nawan Shehar, Cantt, SP Chowk, Shaheen Market, Mall View Homes. Kisi aur ilaqe ke liye pehle WhatsApp par pooch lein. Order ke saath apna ilaqa likh dein, hum bata denge ke kab pohanch sakti hai.' },
    time:    { ur: 'دکان صبح 6 سے 11 بجے اور شام 5 سے رات 10 بجے تک کھلی رہتی ہے۔ {s}۔ واٹس ایپ پر آرڈر کسی بھی وقت بھیج سکتے ہیں۔',
               ro: 'Dukaan subah 6 se 11 baje aur shaam 5 se raat 10 baje tak khuli rehti hai. Abhi {s}. WhatsApp par order kisi bhi waqt bhej sakte hain.' },
    stOpenM: { ur: 'ابھی کھلی ہے، 11 بجے تک', ro: 'Khuli hai, 11 baje tak' },
    stOpenE: { ur: 'ابھی کھلی ہے، رات 10 بجے تک', ro: 'Khuli hai, raat 10 baje tak' },
    stShutD: { ur: 'ابھی بند ہے، شام 5 بجے کھلے گی', ro: 'Band hai, shaam 5 baje khulegi' },
    stShutN: { ur: 'ابھی بند ہے، صبح 6 بجے کھلے گی', ro: 'Band hai, subah 6 baje khulegi' },
    loc:     { ur: 'دکان غلہ منڈی، ملتان میں ہے۔', ro: 'Dukaan Ghalla Mandi, Multan mein hai.' },
    mapBtn:  { ur: 'نقشے پر دیکھیں', ro: 'Naqshe par dekhein' },
    bulk:    { ur: 'شادی، ولیمے اور ہر قسم کی تقریب کے لیے بڑے آرڈر لیتے ہیں۔ تاریخ اور مقدار واٹس ایپ پر بتا دیں، ریٹ اسی وقت مل جائے گا۔',
               ro: 'Shaadi, walime aur har qisam ke function ke liye bare order lete hain. Tareekh aur miqdaar WhatsApp par bata dein, rate usi waqt mil jayega.' },
    bulkWa:  { ur: 'السلام علیکم، شادی یا تقریب کے آرڈر کے بارے میں بات کرنی ہے۔', ro: 'Assalam o Alaikum, shaadi ya function ke order ke baare mein baat karni hai.' },
    pure:    { ur: 'یہ دکان 1970 سے چل رہی ہے اور ہمارا اصول ایک ہی ہے: خالص، تازہ، روزانہ۔ دودھ روز تازہ آتا ہے اور خالص ہوتا ہے۔',
               ro: 'Yeh dukaan 1970 se chal rahi hai aur hamara usool aik hi hai: khalis, taza, rozana. Doodh roz taza aata hai aur khalis hota hai.' },
    pay:     { ur: 'ادائیگی اور ماہانہ حساب کی تفصیل واٹس ایپ پر بتا دیتے ہیں۔', ro: 'Payment aur mahana hisaab ki tafseel WhatsApp par bata dete hain.' },
    payWa:   { ur: 'السلام علیکم، ادائیگی کے بارے میں پوچھنا ہے۔', ro: 'Assalam o Alaikum, payment ke baare mein poochna hai.' },
    bill:    { ur: 'اپنا بل یہاں دیکھیں۔ وہ موبائل نمبر لکھیں جو بل پر چھپا ہے، ہر مہینے کا بل کھل جائے گا۔', ro: 'Apna bill yahan dekhein. Woh mobile number likhein jo bill par chhapa hai, har mahine ka bill khul jayega.' },
    billBtn: { ur: 'میرا بل دیکھیں', ro: 'Mera bill dekhein' },
    human:   { ur: 'جی ضرور۔ واٹس ایپ کریں یا سیدھا کال کر لیں۔', ro: 'Ji zaroor. WhatsApp karein ya seedha call kar lein.' },
    waBtn:   { ur: 'واٹس ایپ کھولیں', ro: 'WhatsApp kholein' },
    waHi:    { ur: 'السلام علیکم', ro: 'Assalam o Alaikum' },
    thanks:  { ur: 'آپ کا شکریہ۔ کچھ اور چاہیے تو بتا دیں۔', ro: 'Aap ka shukria. Kuch aur chahiye to bata dein.' },
    unsure:  { ur: 'یہ بات میں پوری طرح نہیں سمجھ سکا۔ اپنا سوال واٹس ایپ پر بھیج دیں، وہاں جواب مل جائے گا۔',
               ro: 'Yeh baat main poori tarah nahi samajh saka. Apna sawal WhatsApp par bhej dein, wahan jawab mil jayega.' },
    askWa:   { ur: 'سوال واٹس ایپ پر بھیجیں', ro: 'Sawal WhatsApp par bhejein' }
  };
  var UNITS = { l: { ur: 'لیٹر', ro: 'litre' }, kg: { ur: 'کلو', ro: 'kg' } };

  /* ------------------------------------------------------------------ */
  /* State                                                               */
  /* ------------------------------------------------------------------ */
  var LS = 'rams_chat_v1';
  var S = { lang: CONFIG.defaultLang, cart: {}, msgs: [], name: '', addr: '', flow: null, open: false };
  (function () {
    try {
      var d = JSON.parse(localStorage.getItem(LS) || '{}');
      if (d.lang === 'ur' || d.lang === 'ro') S.lang = d.lang;
      if (d.cart && typeof d.cart === 'object') S.cart = d.cart;
      if (Array.isArray(d.msgs)) S.msgs = d.msgs;
      S.name = d.name || ''; S.addr = d.addr || '';
    } catch (e) {}
    for (var id in S.cart) if (!prod(id) || !(S.cart[id] > 0)) delete S.cart[id];
    try {
      if (CONFIG.followSiteLang && !/"lang"/.test(localStorage.getItem(LS) || ''))
        S.lang = (document.documentElement.lang || '').toLowerCase().indexOf('ur') === 0 ? 'ur' : (document.documentElement.lang ? 'ro' : S.lang);
    } catch (e) {}
  })();
  function save() {
    try { localStorage.setItem(LS, JSON.stringify({ lang: S.lang, cart: S.cart, msgs: S.msgs.slice(-40), name: S.name, addr: S.addr })); } catch (e) {}
  }

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */
  function prod(id) { for (var i = 0; i < CONFIG.products.length; i++) if (CONFIG.products[i].id === id) return CONFIG.products[i]; return null; }
  function t(key, vars, lang) {
    var s = (T[key] || {})[lang || S.lang] || '';
    if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }
  function shop(lang) { return (lang || S.lang) === 'ur' ? CONFIG.nameUr : CONFIG.nameRo; }
  function money(n) { return Math.round(n).toLocaleString('en-US'); }
  function num(q) { return String(+(+q).toFixed(2)); }
  function unit(p, lang) { return (UNITS[p.unit] || {})[lang || S.lang] || p.unit; }
  function qtyText(p, q, lang) { return num(q) + ' ' + unit(p, lang); }
  function isUr(s) { return /[\u0600-\u06FF]/.test(s || ''); }
  function waLink(text) { return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function icon(d, o) {
    o = o || {};
    var NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', o.size || 22); s.setAttribute('height', o.size || 22); s.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', d);
    if (o.fill) { p.setAttribute('fill', 'currentColor'); }
    else { p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'currentColor'); p.setAttribute('stroke-width', o.w || 2); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round'); }
    s.appendChild(p); return s;
  }
  var I = {
    drop: 'M12 2.6c3.3 4.4 6.6 8 6.6 11.7a6.6 6.6 0 1 1-13.2 0c0-3.7 3.3-7.3 6.6-11.7z',
    spark: 'M10.5 3.5l1.75 4.9a3.2 3.2 0 0 0 1.95 1.95l4.9 1.75-4.9 1.75a3.2 3.2 0 0 0-1.95 1.95L10.5 20.7l-1.75-4.9a3.2 3.2 0 0 0-1.95-1.95L1.9 12.1l4.9-1.75A3.2 3.2 0 0 0 8.75 8.4zM19 1.6l.75 2.05 2.05.75-2.05.75L19 7.2l-.75-2.05-2.05-.75 2.05-.75zM19.4 16.6l.55 1.5 1.5.55-1.5.55-.55 1.5-.55-1.5-1.5-.55 1.5-.55z',
    down: 'M6 9.5l6 6 6-6',
    x: 'M6.5 6.5l11 11M17.5 6.5l-11 11',
    up: 'M12 19V5.5M5.8 11.5L12 5.3l6.2 6.2',
    tel: 'M6.6 3.5h2.7l1.4 4-2 1.5a12 12 0 0 0 6.300 6.300l1.5-2 4 1.400v2.700a2 2 0 0 1-2.200 2A17 17 0 0 1 4.600 5.700 2 2 0 0 1 6.600 3.500z',
    pin: 'M12 21s6.500-5.600 6.500-11A6.500 6.500 0 0 0 5.500 10c0 5.400 6.500 11 6.500 11zm0-8.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',
    wa: 'M17.472 14.382c-.297-.149-1.758-.867-2.030-.967-.273-.099-.471-.148-.670.150-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.150-1.255-.463-2.390-1.475-.883-.788-1.480-1.761-1.653-2.059-.173-.297-.018-.458.130-.606.134-.133.298-.347.446-.520.149-.174.198-.298.298-.497.099-.198.050-.371-.025-.520-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.500-.669-.510-.173-.008-.371-.010-.570-.010-.198 0-.520.074-.792.372-.272.297-1.040 1.016-1.040 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.200 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.360.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.570-.347M12.051 21.785h-.004a9.870 9.870 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.860 9.860 0 0 1-1.510-5.260c.001-5.450 4.436-9.884 9.888-9.884 2.640 0 5.122 1.030 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.450-4.437 9.884-9.885 9.884M20.464 3.488A11.815 11.815 0 0 0 12.050 0C5.495 0 .160 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 0 0-3.480-8.413z'
  };

  /* ------------------------------------------------------------------ */
  /* Sawal samajhna (Urdu, Roman Urdu aur English)                       */
  /* ------------------------------------------------------------------ */
  var PKEY = {
    milk: ['doodh', 'dudh', 'dodh', 'dhoodh', 'milk', 'دودھ'],
    dahi: ['dahi', 'dahee', 'dahii', 'yogurt', 'yoghurt', 'curd', 'دہی'],
    cream: ['cream', 'kreem', 'malai', 'balai', 'کریم', 'ملائی', 'بالائی'],
    ghee: ['ghee', 'ghi', 'گھی'],
    aata: ['aata', 'atta', 'flour', 'gandum', 'آٹا', 'آٹے', 'گندم'],
    makhan: ['makhan', 'makkhan', 'makhn', 'butter', 'مکھن'],
    khoya: ['khoya', 'khoa', 'khowa', 'mawa', 'کھویا', 'کھوئے']
  };
  var PMAP = {}; for (var pk in PKEY) PKEY[pk].forEach(function (w) { PMAP[w] = pk; });
  var UNITW = { kg: 1, kilo: 1, kilos: 1, kilogram: 1, 'کلو': 1, l: 1, ltr: 1, litre: 1, liter: 1, litres: 1, liters: 1, 'لیٹر': 1, g: 0.001, gm: 0.001, gram: 0.001, grams: 0.001, 'گرام': 0.001, ml: 0.001 };
  var NUMW = { aadha: 0.5, adha: 0.5, aadhi: 0.5, half: 0.5, 'آدھا': 0.5, 'آدھی': 0.5, pao: 0.25, paao: 0.25, 'پاؤ': 0.25,
    ek: 1, aik: 1, one: 1, 'ایک': 1, 'do': 2, two: 2, 'دو': 2, teen: 3, three: 3, 'تین': 3, char: 4, chaar: 4, four: 4, 'چار': 4,
    panch: 5, paanch: 5, five: 5, 'پانچ': 5, chay: 6, six: 6, 'چھ': 6, saat: 7, seven: 7, 'سات': 7, aath: 8, eight: 8, 'آٹھ': 8,
    nau: 9, nine: 9, 'نو': 9, das: 10, ten: 10, 'دس': 10, dedh: 1.5, derh: 1.5, 'ڈیڑھ': 1.5, dhai: 2.5, dhaai: 2.5, 'ڈھائی': 2.5 };
  var FILL = {}; ('taza fresh khalis pure desi ka ki ke wala wali of ' +
    'تازہ خالص دیسی کا کی کے والا والی').split(' ').forEach(function (w) { FILL[w] = 1; });

  var INTENT = [
    ['bulk', 'shaadi shadi wedding function bulk walim mehndi barat event taqreeb thok شادی تقریب فنکشن ولیم مہندی بارات تھوک'],
    ['deliv', 'deliver ghar$ home$ pohanch pohnch ڈیلیور گھر پہنچ'],
    ['time', 'time$ timing khul band$ open close$ closed$ baje$ kab$ waqt ٹائم وقت کھل بند$ بجے کب$'],
    ['loc', 'address location kahan kidhar map$ pata$ pta$ jagah پتہ پتا ایڈریس کہاں کدھر لوکیشن نقش'],
    ['bill', 'bill$ bills$ hisaab hisab khata$ khaata بل$ حساب کھات'],
    ['pay', 'pay$ payment paise paisa jazz easypaisa advance udhar udhaar mahana monthly bank ادائیگی پیسے ادھار ماہانہ ایڈوانس'],
    ['pure', 'khalis pure milawat pani$ quality taza fresh asli خالص ملاوٹ پانی تازہ اصلی کوالٹی'],
    ['rates', 'rate price qeemat keemat bhao list$ kitne kitna kitni menu ریٹ قیمت بھاؤ لسٹ کتنے کتنا کتنی'],
    ['order', 'order mangwa chahiye chahye lena$ book$ bhej khareed آرڈر منگوا چاہیے لینا بھیج خرید'],
    ['human', 'insaan banda call$ number whatsapp baat$ contact rabta phone نمبر کال رابطہ بات$ واٹس فون'],
    ['thanks', 'shukri thank thanx jazak mehrbani شکری جزاک مہربانی'],
    ['greet', 'salam assalam aoa$ hello hi$ hey$ سلام السلام ہیلو']
  ].map(function (r) { return [r[0], r[1].split(' ')]; });
  var PRICEQ = 'rate price qeemat keemat bhao kitne kitna kitni ریٹ قیمت بھاؤ کتنے کتنا کتنی'.split(' ');

  function tokenize(text) {
    var s = String(text).toLowerCase()
      .replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); })
      .replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
      .replace(/(^|\s)1\s*\/\s*2(?=\s|$)/g, '$1 0.5').replace(/(^|\s)1\s*\/\s*4(?=\s|$)/g, '$1 0.25');
    s = s.replace(/[^\p{L}\p{M}\p{N}.\s]/gu, ' ').replace(/\.(?!\d)/g, ' ').replace(/(^|[^\d])\.(?=\d)/g, '$1 0.');
    s = s.replace(/(\d)([^\d.\s])/g, '$1 $2').replace(/([^\d.\s])(\d)/g, '$1 $2');
    return s.split(/\s+/).filter(Boolean);
  }
  function hasStem(tokens, stems) {
    return tokens.some(function (tk) {
      return stems.some(function (st) {
        return st.charAt(st.length - 1) === '$' ? tk === st.slice(0, -1) : tk.indexOf(st) === 0;
      });
    });
  }
  function parse(text) {
    var tk = tokenize(text), used = {}, found = {}, order = [];
    function n(i) { var w = tk[i]; if (w == null) return null; if (/^\d+(\.\d+)?$/.test(w)) return parseFloat(w); return NUMW[w] != null ? NUMW[w] : null; }
    function qtyFor(i) {
      var j = i - 1, mult = 1, steps = 0, v;
      while (j >= 0 && steps < 6) {
        var w = tk[j];
        if (UNITW[w] != null) { mult = UNITW[w]; j--; steps++; continue; }
        if (FILL[w]) { j--; steps++; continue; }
        v = n(j);
        if (v != null && !used[j]) { used[j] = 1; return v * mult; }
        break;
      }
      v = n(i + 1);
      if (v != null && !used[i + 1]) {
        var u = UNITW[tk[i + 2]], digit = /^\d/.test(tk[i + 1]);
        if (digit || u != null) { used[i + 1] = 1; return v * (u != null ? u : 1); }
      }
      return null;
    }
    tk.forEach(function (w, i) {
      var key = PMAP[w]; if (!key) return;
      var id = key;
      if (!prod(id)) return;
      var q = qtyFor(i);
      if (q != null && !(q > 0 && q <= 1000)) q = null;
      if (!(id in found)) { found[id] = q; order.push(id); }
      else if (found[id] == null && q != null) found[id] = q;
    });
    var intent = '';
    for (var k = 0; k < INTENT.length; k++) if (hasStem(tk, INTENT[k][1])) { intent = INTENT[k][0]; break; }
    return {
      tokens: tk, intent: intent, priceQ: hasStem(tk, PRICEQ),
      items: order.map(function (id) { return { id: id, qty: found[id] }; })
    };
  }

  /* ------------------------------------------------------------------ */
  /* Dukaan khuli hai ya band (hamesha Pakistan ka waqt)                  */
  /* ------------------------------------------------------------------ */
  function pkHour() { var d = new Date(Date.now() + (300 + new Date().getTimezoneOffset()) * 60000); return d.getHours() + d.getMinutes() / 60; }
  function status() {
    var h = pkHour(), a = CONFIG.hours[0], b = CONFIG.hours[1];
    if (h >= a[0] && h < a[1]) return { open: true, key: 'stOpenM' };
    if (h >= b[0] && h < b[1]) return { open: true, key: 'stOpenE' };
    return { open: false, key: (h >= a[1] && h < b[0]) ? 'stShutD' : 'stShutN' };
  }

  /* ------------------------------------------------------------------ */
  /* Design                                                              */
  /* ------------------------------------------------------------------ */
  var CSS = [
    ':host{all:initial}',
    '.r{--navy:#7C2D12;--navy2:#883A1E;--deep:#592512;--gold:#C59B4E;--goldhi:#E8CB7C;--goldink:#876211;--milk:#FCF9F4;--paper:#fff;--ink:#1D110A;--mut:#8E5E4C;--tx:#7C2D12;--line:rgba(110,46,23,.13);--wa:#1E8E4E;',
    '--ease:cubic-bezier(.22,1,.36,1);--spring:cubic-bezier(.34,1.36,.5,1);--la:"IBM Plex Sans",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;--ur:"IBM Plex Sans","Noto Nastaliq Urdu","Jameel Noori Nastaleeq","Urdu Typesetting",serif;--dp:Fraunces,Georgia,"Times New Roman",serif;',
    'color:var(--ink);-webkit-tap-highlight-color:transparent;-webkit-font-smoothing:antialiased;text-size-adjust:100%;-webkit-text-size-adjust:100%}',
    '.r.dk{--milk:#1D110A;--paper:#18110A;--ink:#F5ECDD;--mut:#AE9879;--tx:#F1E8D9;--goldink:#D6B074;--line:rgba(230,204,160,.18)}',
    '*,*::before,*::after{box-sizing:border-box}',
    'button{font:inherit;color:inherit;cursor:pointer;margin:0;-webkit-appearance:none;appearance:none;touch-action:manipulation}',
    ':focus-visible{outline:2px solid var(--gold);outline-offset:2px}',
    '.la{font-family:var(--la);font-size:15px;line-height:1.5;direction:ltr}',
    '.ur{font-family:var(--ur);font-size:14.5px;line-height:2.2;direction:rtl}',

    /* gol button */
    '.l{position:fixed;z-index:2147483000;bottom:calc(var(--ob) + var(--sb,env(safe-area-inset-bottom,0px)));width:60px;height:60px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;color:#FCF9F4;',
    'background:radial-gradient(120% 120% at 30% 18%,#A8431B,var(--navy2) 38%,var(--deep) 80%);',
    'box-shadow:inset 0 0 0 1.5px var(--goldhi),0 14px 30px -10px rgba(60,34,17,.6),0 3px 8px rgba(60,34,17,.22);transition:transform .4s var(--spring),opacity .25s ease,bottom .55s var(--ease)}',
    '.right .l{right:20px}.left .l{left:20px}',
    '.l::after{content:"";position:absolute;inset:-5px;border-radius:50%;border:1.5px solid var(--gold);opacity:0;animation:ring 2.6s var(--ease) 1.2s 2}',
    '.l:hover{transform:translateY(-3px)}.l:active{transform:scale(.93)}',
    '.l svg{animation:tw 2.8s ease-in-out 2s 2;transform-origin:center}@keyframes tw{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.14) rotate(10deg)}}',
    '.ab{position:absolute;left:-3px;top:-3px;width:19px;height:19px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#E8CB7C,#B4841F);box-shadow:0 0 0 2px var(--deep)}',
    '.open .l{opacity:0;pointer-events:none;transform:scale(.5)}',

    /* salam wala bubble */
    '.t{position:fixed;z-index:2147483000;transition:bottom .55s var(--ease);bottom:calc(var(--ob) + 76px + var(--sb,env(safe-area-inset-bottom,0px)));max-width:min(300px,calc(100vw - 40px));background:var(--paper);border-radius:20px;padding:9px 16px 9px 40px;',
    'box-shadow:0 18px 40px -16px rgba(60,34,17,.45),0 0 0 1px var(--line);cursor:pointer;animation:pop .6s var(--spring) both;transform-origin:100% 100%}',
    '.right .t{right:20px;border-bottom-right-radius:6px}.left .t{left:20px;border-bottom-left-radius:6px;transform-origin:0 100%}',
    '.t.la{padding:11px 16px 11px 40px}',
    '.t .tx{position:absolute;left:4px;top:50%;margin-top:-18px;width:36px;height:36px;border:0;background:none;border-radius:50%;display:grid;place-items:center;color:var(--mut)}',
    '.open .t{display:none}',

    /* panel */
    '.p{position:fixed;z-index:2147483001;bottom:20px;width:396px;max-width:calc(100vw - 32px);height:min(690px,calc(100vh - 40px));',
    'background:var(--milk);border-radius:26px;overflow:hidden;display:flex;flex-direction:column;outline:0;',
    'box-shadow:0 36px 80px -24px rgba(60,34,17,.5),0 8px 24px -12px rgba(60,34,17,.3),0 0 0 1px rgba(60,34,17,.08);',
    'opacity:0;transform:translateY(24px) scale(.9);visibility:hidden;pointer-events:none;transition:opacity .2s ease,transform .3s var(--ease),visibility 0s .3s}',
    '.right .p{right:20px;transform-origin:100% 100%}.left .p{left:20px;transform-origin:0 100%}',
    '.open .p{opacity:1;transform:none;visibility:visible;pointer-events:auto;transition:opacity .25s ease,transform .55s var(--spring),visibility 0s}',

    /* header */
    '.h{position:relative;flex:none;display:flex;align-items:center;gap:10px;padding:14px 10px 32px 14px;color:#fff;direction:ltr;',
    'background:radial-gradient(150% 130% at 88% -30%,#A8431B 0,var(--navy2) 36%,var(--deep) 80%)}',
    '.av{position:relative;flex:none;width:46px;height:46px;border-radius:50%;background:#FCF9F4;color:#7C2D12;display:grid;place-items:center;box-shadow:0 0 0 1.5px var(--goldhi),0 0 0 5px rgba(232,203,124,.16)}',
    '.av img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover}',
    '.dot{position:absolute;right:-1px;bottom:-1px;width:13px;height:13px;border-radius:50%;border:2.5px solid var(--deep);background:#B4A283;transition:background .3s}',
    '.dot.on{background:#35D07F}',
    '.hn{flex:1;min-width:0}',
    '.hn .n{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.hn .n.la{font-family:var(--dp);font-weight:400;font-size:17px;line-height:1.35;letter-spacing:-.01em}',
    '.hn .n.ur{font-size:17px;line-height:1.9;font-weight:600;text-align:left}',
    '.hn .s{display:block;opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.hn .s.la{font-size:12px;line-height:1.4}.hn .s.ur{font-size:11.5px;line-height:1.9;text-align:left}',
    '.lg{flex:none;height:34px;padding:0 11px;border-radius:17px;border:1px solid rgba(232,203,124,.5);background:rgba(255,255,255,.08);color:var(--goldhi);display:inline-flex;align-items:center;transition:background .2s}',
    '.lg.la{font-size:13px;line-height:1;font-weight:500}.lg.ur{font-family:"Nastaliq Mini","Noto Nastaliq Urdu","Urdu Typesetting",serif;font-size:12.5px;line-height:1.6;padding-bottom:5px}',
    '.lg:hover{background:rgba(255,255,255,.14)}',
    '.cl{flex:none;width:40px;height:40px;border-radius:50%;border:0;background:none;display:grid;place-items:center;color:#fff;opacity:.9;transition:background .2s}',
    '.cl:hover{background:rgba(255,255,255,.12)}',
    '.wv{position:absolute;left:0;right:0;bottom:-1px;height:22px;overflow:hidden;pointer-events:none}',
    '.wv svg{position:absolute;left:0;bottom:0;width:200%;height:100%;display:block}',
    '.wv .w1{fill:rgba(250,248,242,.3)}',
    '.wv .w2{fill:var(--milk)}',

    /* baat cheet */
    '.b{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:8px 14px 10px;display:flex;flex-direction:column;scrollbar-width:thin;scrollbar-color:rgba(142,94,76,.35) transparent;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 14px);mask-image:linear-gradient(180deg,transparent 0,#000 14px)}',
    '.b>*{flex:none}',
    '.m{max-width:86%;padding:8px 14px;border-radius:19px;margin-top:8px;white-space:pre-line;overflow-wrap:anywhere}',
    '.m.la{padding:10px 14px}',
    '.m.bo{align-self:flex-start;background:var(--paper);box-shadow:0 0 0 1px var(--line),0 6px 14px -10px rgba(60,34,17,.25)}',
    '.m.us{align-self:flex-end;background:var(--navy);color:#fff}',
    '.ltr .m.bo{border-bottom-left-radius:6px}.ltr .m.us{border-bottom-right-radius:6px}',
    '.rtl .m.bo{border-bottom-right-radius:6px}.rtl .m.us{border-bottom-left-radius:6px}',
    '.rtl .b{direction:rtl}.ltr .b{direction:ltr}',
    '.new{animation:rise .42s var(--ease) both}',
    '.c{align-self:stretch;background:var(--paper);border-radius:22px;margin-top:8px;padding:12px 16px 6px;box-shadow:0 0 0 1px var(--line),0 12px 26px -18px rgba(60,34,17,.35)}',
    '.c .ct{display:flex;align-items:center;gap:10px;color:var(--tx)}',
    '.c .ct::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,var(--gold),transparent)}',
    '.rtl .c .ct::after{background:linear-gradient(270deg,var(--gold),transparent)}',
    '.c .ct.la{font-family:var(--dp);font-weight:400;font-size:19px;letter-spacing:-.01em}.c .ct.ur{font-size:16px;font-weight:600}',
    '.c .cn{color:var(--mut)}.c .cn.la{font-size:13px;margin:2px 0 4px}.c .cn.ur{font-size:12.5px}',
    '.row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 0;border-top:1px solid var(--line)}',
    '.row.r0{border-top:0}',
    '.row{min-height:58px}.row .pn{display:block;color:var(--ink)}.row .pn.la{font-weight:600}.row .pn.ur{font-weight:600;font-size:15px;line-height:1.85}',
    '.row .pp{display:block;color:var(--goldink)}.row .pp.la{font-size:13.5px;font-weight:500;margin-top:1px}.row .pp.ur{font-size:13px;line-height:1.75}',
    '.q{flex:none;direction:ltr}',
    '.ad{width:42px;height:42px;border-radius:50%;border:1.5px solid var(--gold);background:var(--paper);color:var(--tx);display:grid;place-items:center;font:400 24px/1 var(--la);padding:0 0 2px;transition:transform .3s var(--spring),background .2s,color .2s}',
    '.ad:hover{background:var(--navy);color:#fff;border-color:var(--navy)}.ad:active{transform:scale(.9)}',
    '.sp{display:inline-flex;align-items:center;height:42px;border-radius:21px;background:var(--navy);color:#fff;animation:grow .4s var(--spring) both}',
    '.sp button{width:40px;height:42px;border:0;background:none;color:#fff;font:400 22px/1 var(--la);padding:0 0 2px;border-radius:21px;transition:transform .25s var(--spring)}',
    '.sp button:active{transform:scale(.8)}',
    '.sp .qv{min-width:58px;text-align:center;white-space:nowrap;display:inline-block}',
    '.sp .qv.la{font:600 13.5px/1 var(--la)}.sp .qv.ur{font-size:12.5px;line-height:1.8;direction:rtl;padding-bottom:4px}',
    '.bump{animation:bump .32s var(--spring)}',
    '.sl{display:flex;justify-content:space-between;gap:12px;padding:6px 0}',
    '.sl span:last-child{white-space:nowrap;color:var(--goldink)}',
    '.sl.tt{border-top:1px solid var(--gold);margin-top:6px;padding-top:9px;font-weight:600;color:var(--tx)}.sl.tt span:last-child{color:var(--tx)}',
    '.sm{color:var(--mut);padding:2px 0}.sm.la{font-size:13.5px}.sm.ur{font-size:13px}',
    '.sm b{color:var(--ink);font-weight:600}',
    '.ac{align-self:stretch;display:flex;flex-direction:column;gap:8px;margin-top:8px}',
    '.c .ac{margin:10px 0 8px}',
    '.bt{min-height:48px;border-radius:16px;border:0;display:flex;align-items:center;justify-content:center;gap:9px;text-decoration:none;padding:4px 16px;transition:transform .3s var(--spring),filter .2s}',
    '.bt.la{font-weight:600;font-size:15px}.bt.ur{font-weight:600;font-size:14.5px;line-height:1.9}',
    '.bt:active{transform:scale(.97)}.bt:hover{filter:brightness(1.05)}',
    '.bt.wa{background:var(--wa);color:#fff;box-shadow:0 10px 20px -12px rgba(30,142,78,.8)}',
    '.bt.gh{background:var(--paper);color:var(--tx);box-shadow:inset 0 0 0 1px var(--line)}',
    '.bt .ph{direction:ltr;font-family:var(--la);font-weight:600;font-size:15px;letter-spacing:.02em}',
    '.ty{align-self:flex-start;display:inline-flex;gap:7px;align-items:flex-end;height:38px;padding:0 16px 11px;margin-top:8px;border-radius:19px;background:var(--paper);box-shadow:0 0 0 1px var(--line)}',
    '.ty i{width:8px;height:8px;background:var(--tx);border-radius:0 50% 50% 50%;transform:rotate(45deg);animation:drip 1.15s ease-in-out infinite}',
    '.ty i:nth-child(2){animation-delay:.16s}.ty i:nth-child(3){animation-delay:.32s}',

    /* neeche wala hissa */
    '.ft{flex:none;background:var(--milk)}',
    '.ch{display:flex;gap:8px;overflow-x:auto;padding:8px 14px 8px;scrollbar-width:none;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;',
    '-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 14px,#000 calc(100% - 26px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 14px,#000 calc(100% - 26px),transparent 100%)}',
    '.ch::-webkit-scrollbar{display:none}',
    '.rtl .ch{direction:rtl}',
    '.k{flex:none;min-height:40px;padding:0 15px;border-radius:20px;border:1px solid rgba(196,149,44,.6);background:var(--paper);color:var(--tx);white-space:nowrap;scroll-snap-align:start;display:inline-flex;align-items:center;max-width:260px;overflow:hidden;text-overflow:ellipsis;transition:background .2s,color .2s,transform .3s var(--spring),border-color .2s}',
    '.k.la{font-size:14px;font-weight:500}.k.ur{font-size:13.5px;line-height:1.9;padding-bottom:4px}',
    '.k:hover{background:var(--navy);color:#fff;border-color:var(--navy)}.k:active{transform:scale(.95)}',
    '.cb{margin:2px 12px 8px;padding:7px 7px 7px 18px;border-radius:20px;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:space-between;gap:10px;animation:rise .45s var(--spring) both;box-shadow:0 14px 26px -16px rgba(60,34,17,.8)}',
    '.rtl .cb{direction:rtl;padding:7px 18px 7px 7px}',
    '.cb .ci{min-width:0}.cb .cc{display:block;opacity:.75}.cb .cc.la{font-size:12.5px;line-height:1.3}.cb .cc.ur{font-size:11.5px;line-height:1.7}',
    '.cb .cv{display:block;font:600 17px/1.3 var(--la);direction:ltr;color:var(--goldhi);font-variant-numeric:tabular-nums}',
    '.rtl .cb .cv{text-align:right}',
    '.go{flex:none;min-height:42px;padding:0 18px;border-radius:15px;border:0;background:linear-gradient(180deg,var(--goldhi),var(--gold));color:#1D110A;display:inline-flex;align-items:center;transition:transform .3s var(--spring)}',
    '.go.la{font-weight:600;font-size:14.5px}.go.ur{font-weight:600;font-size:14px;line-height:1.9;padding-bottom:4px}',
    '.go:active{transform:scale(.95)}',
    '.f{display:flex;align-items:center;gap:8px;padding:6px 12px 12px;direction:ltr}',
    '.in{flex:1;min-width:0;height:48px;border-radius:24px;border:1px solid var(--line);background:var(--paper);padding:0 18px;color:var(--ink);outline:0;margin:0;transition:border-color .2s,box-shadow .2s;-webkit-appearance:none;appearance:none}',
    '.in.la{font:400 16px/1.2 var(--la)}.in.ur{font-family:var(--ur);font-size:16px;line-height:1.2;padding-bottom:6px}',
    '.in::placeholder{color:var(--mut);opacity:.8}',
    '.in:focus{border-color:var(--gold);box-shadow:0 0 0 4px rgba(196,149,44,.2)}',
    '.sd{flex:none;width:48px;height:48px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;background:linear-gradient(180deg,var(--goldhi),var(--gold));color:#1D110A;transition:transform .35s var(--spring),opacity .2s,filter .2s}',
    '.sd:disabled{opacity:.4;filter:saturate(.4);cursor:default}',
    '.sd:not(:disabled):active{transform:scale(.88)}',

    '@keyframes ring{0%{opacity:.7;transform:scale(.92)}100%{opacity:0;transform:scale(1.28)}}',
    '@keyframes pop{0%{opacity:0;transform:translateY(8px) scale(.8)}100%{opacity:1;transform:none}}',
    '@keyframes rise{0%{opacity:0;transform:translateY(12px)}100%{opacity:1;transform:none}}',
    '@keyframes grow{0%{opacity:.4;transform:scale(.7)}100%{opacity:1;transform:none}}',
    '@keyframes bump{0%{transform:scale(1)}45%{transform:scale(1.22)}100%{transform:scale(1)}}',
    '@keyframes drip{0%,100%{transform:translateY(-5px) rotate(45deg) scale(.7);opacity:.3}55%{transform:translateY(4px) rotate(45deg) scale(1);opacity:1}}',

    /* mobile: poori screen */
    '@media (max-width:520px){',
    '.p,.right .p,.left .p{left:0;right:0;top:var(--vt,0px);bottom:auto;width:auto;max-width:none;height:var(--vh,100dvh);border-radius:0;box-shadow:none;opacity:1;transform:translateY(102%);transition:transform .36s cubic-bezier(.4,0,.8,.4),visibility 0s .36s}',
    '.open .p{transform:none;transition:transform .5s var(--ease),visibility 0s}',
    '.h{padding-top:calc(12px + env(safe-area-inset-top,0px))}',
    '.f{padding-bottom:calc(10px + env(safe-area-inset-bottom,0px))}',
    '.m{max-width:88%}',
    '}',
    '@media (prefers-reduced-motion:reduce){.r *,.r *::before,.r *::after{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important}.wv svg{animation:none !important}}'
  ].join('');

  /* ------------------------------------------------------------------ */
  /* Banawat                                                             */
  /* ------------------------------------------------------------------ */
  var host, root, R = {}, steppers = {}, queue = Promise.resolve(), fontsDone = false, prevOverflow = null, lastFocus = null;
  var mqMobile = window.matchMedia ? window.matchMedia('(max-width:520px)') : { matches: false };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function fc(lang) { return (lang || S.lang) === 'ur' ? 'ur' : 'la'; }
  function fcText(s) { return isUr(s) ? 'ur' : 'la'; }

  function loadFonts() {
    if (fontsDone) return; fontsDone = true;
    try {
      if (document.querySelector('link[href*="Nastaliq"],[data-rams-fonts]')) return;
      var a = document.createElement('link'); a.rel = 'preconnect'; a.href = 'https://fonts.gstatic.com'; a.crossOrigin = 'anonymous';
      var b = document.createElement('link'); b.rel = 'stylesheet';
      b.href = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400&family=Manrope:wght@400;500;600&family=Noto+Nastaliq+Urdu:wght@400;600&display=swap';
      document.head.appendChild(a); document.head.appendChild(b);
    } catch (e) {}
  }

  function wavePath(period, amp, base) {
    var d = 'M0 ' + base + ' Q' + period / 4 + ' ' + (base - amp) + ' ' + period / 2 + ' ' + base;
    for (var x = period; x <= 1200; x += period / 2) d += ' T' + x + ' ' + base;
    return d + ' L1200 22 L0 22 Z';
  }

  function build() {
    host = document.createElement('div'); host.id = 'rams-chat';
    host.style.setProperty('--ob', (CONFIG.offsetBottom || 20) + 'px');
    var sh = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var st = document.createElement('style'); st.textContent = CSS; sh.appendChild(st);
    root = el('div', 'r ' + (CONFIG.side === 'left' ? 'left' : 'right')); sh.appendChild(root);

    /* panel */
    R.panel = el('div', 'p'); R.panel.setAttribute('role', 'dialog'); R.panel.tabIndex = -1; R.panel.setAttribute('aria-hidden', 'true');
    var h = el('div', 'h');
    var av = el('div', 'av');
    var drop = icon(I.spark, { fill: 1, size: 24 });
    if (CONFIG.logoUrl) {
      var img = el('img'); img.alt = ''; img.width = 46; img.height = 46; img.decoding = 'async';
      img.onerror = function () { if (img.parentNode) img.parentNode.replaceChild(drop, img); };
      img.src = CONFIG.logoUrl; av.appendChild(img);
    } else av.appendChild(drop);
    var ab = el('span', 'ab'); ab.appendChild(icon(I.spark, { fill: 1, size: 11 })); av.appendChild(ab);
    R.dot = el('span', 'dot'); av.appendChild(R.dot);
    var hn = el('div', 'hn'); R.name = el('span', 'n'); R.stat = el('span', 's'); hn.appendChild(R.name); hn.appendChild(R.stat);
    R.lang = el('button', 'lg'); R.lang.type = 'button';
    R.close = el('button', 'cl'); R.close.type = 'button'; R.close.appendChild(icon(I.down, { size: 24 }));
    var wv = el('div', 'wv'), NS = 'http://www.w3.org/2000/svg';
    [['w1', wavePath(200, 6, 11)], ['w2', wavePath(300, 9, 13)]].forEach(function (w) {
      var s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
      s.setAttribute('viewBox', '0 0 1200 22'); s.setAttribute('preserveAspectRatio', 'none'); s.setAttribute('class', w[0]); s.setAttribute('aria-hidden', 'true');
      p.setAttribute('d', w[1]); s.appendChild(p); wv.appendChild(s);
    });
    h.appendChild(av); h.appendChild(hn); h.appendChild(R.lang); h.appendChild(R.close); h.appendChild(wv);

    R.body = el('div', 'b'); R.body.setAttribute('role', 'log'); R.body.setAttribute('aria-live', 'polite');
    var ft = el('div', 'ft');
    R.chips = el('div', 'ch'); R.cart = el('div'); 
    var f = el('div', 'f');
    R.input = el('input', 'in'); R.input.type = 'text'; R.input.setAttribute('dir', 'auto'); R.input.setAttribute('enterkeyhint', 'send'); R.input.autocomplete = 'off'; R.input.maxLength = 300;
    R.send = el('button', 'sd'); R.send.type = 'button'; R.send.disabled = true; R.send.appendChild(icon(I.up, { size: 22, w: 2.4 }));
    f.appendChild(R.input); f.appendChild(R.send);
    ft.appendChild(R.chips); ft.appendChild(R.cart); ft.appendChild(f);
    R.panel.appendChild(h); R.panel.appendChild(R.body); R.panel.appendChild(ft);

    /* gol button */
    R.launch = el('button', 'l'); R.launch.type = 'button'; R.launch.setAttribute('aria-expanded', 'false');
    R.launch.appendChild(icon(I.spark, { fill: 1, size: 30 }));

    root.appendChild(R.panel); root.appendChild(R.launch);
    document.body.appendChild(host);

    R.launch.addEventListener('click', function () { S.open ? close() : open(); });
    R.close.addEventListener('click', close);
    R.lang.addEventListener('click', function () { S.lang = S.lang === 'ur' ? 'ro' : 'ur'; save(); paintAll(); });
    R.send.addEventListener('click', submit);
    R.input.addEventListener('input', function () { R.send.disabled = !R.input.value.trim(); });
    R.input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); submit(); } });
    R.input.addEventListener('focus', function () { setTimeout(toEnd, 320); });
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape' && S.open) close(); });
    document.addEventListener('click', function (e) {
      var n = e.target && e.target.closest ? e.target.closest('[data-rams-chat]') : null;
      if (n) { e.preventDefault(); open(); }
    });
    if (window.visualViewport) {
      var vv = function () {
        host.style.setProperty('--vh', window.visualViewport.height + 'px');
        host.style.setProperty('--vt', window.visualViewport.offsetTop + 'px');
      };
      window.visualViewport.addEventListener('resize', function () { vv(); if (S.open) toEnd(true); }); window.visualViewport.addEventListener('scroll', vv); vv();
    }
    setInterval(paintStatus, 60000);
    siteLang(); paintAll(); paintTheme(); lift();
    try {
      var mo = new MutationObserver(function () { paintTheme(); siteLang(); lift(); });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
      (CONFIG.avoid || []).forEach(function (a) { var n = document.querySelector(a[0]); if (n) mo.observe(n, { attributes: true, attributeFilter: ['class', 'style'] }); });
      window.addEventListener('resize', lift);
      var mq = window.matchMedia('(prefers-color-scheme:dark)');
      if (mq.addEventListener) mq.addEventListener('change', paintTheme); else if (mq.addListener) mq.addListener(paintTheme);
    } catch (e) {}

    var idle = window.requestIdleCallback || function (fn) { return setTimeout(fn, 1500); };
    idle(loadFonts);
    if (CONFIG.teaser) setTimeout(showTeaser, 3800);
  }

  /* ------------------------------------------------------------------ */
  /* Rang bharna                                                         */
  /* ------------------------------------------------------------------ */
  function paintTheme() {
    var dark = CONFIG.theme === 'dark';
    if (CONFIG.theme === 'auto') {
      var a = document.documentElement.getAttribute('data-theme');
      dark = a === 'dark' || (a !== 'light' && !!(window.matchMedia && window.matchMedia('(prefers-color-scheme:dark)').matches));
    }
    root.classList.toggle('dk', dark);
  }
  var seenSiteLang = null;
  function siteLang() {
    if (!CONFIG.followSiteLang) return;
    var l = (document.documentElement.lang || '').toLowerCase().indexOf('ur') === 0 ? 'ur' : 'ro';
    if (seenSiteLang === null) { seenSiteLang = l; return; }
    if (l !== seenSiteLang) { seenSiteLang = l; if (S.lang !== l) { S.lang = l; save(); paintAll(); } }
  }
  function lift() {
    var ob = CONFIG.offsetBottom || 20, lifted = false;
    (CONFIG.avoid || []).forEach(function (a) {
      var n = document.querySelector(a[0]); if (!n) return;
      var cs = window.getComputedStyle(n);
      if (cs.display === 'none' || cs.position !== 'fixed' || (a[1] && !n.classList.contains(a[1]))) return;
      var v = (parseFloat(cs.bottom) || 0) + n.offsetHeight + 12;
      if (v > ob) { ob = v; lifted = true; }
    });
    host.style.setProperty('--ob', ob + 'px');
    if (lifted) host.style.setProperty('--sb', '0px'); else host.style.removeProperty('--sb');
  }
  function paintStatus() {
    var s = status();
    R.dot.className = 'dot' + (s.open ? ' on' : '');
    R.stat.className = 's ' + fc(); R.stat.textContent = t(s.key);
  }
  function paintAll() {
    var rtl = S.lang === 'ur';
    root.classList.toggle('rtl', rtl); root.classList.toggle('ltr', !rtl);
    R.name.className = 'n ' + fc(); R.name.textContent = shop();
    R.panel.setAttribute('aria-label', shop());
    R.lang.className = 'lg ' + (rtl ? 'la' : 'ur'); R.lang.textContent = t('langBtn');
    R.close.setAttribute('aria-label', t('close'));
    R.launch.setAttribute('aria-label', t('openLbl'));
    R.input.className = 'in ' + fc();
    R.send.setAttribute('aria-label', t('send'));
    paintStatus(); paintThread(); paintChips(); paintCart(false);
  }
  function paintThread() {
    steppers = {}; R.body.textContent = '';
    S.msgs.forEach(function (m) { var n = renderMsg(m); if (n) R.body.appendChild(n); });
    toEnd(true);
  }
  function toEnd(instant) {
    if (!R.body) return;
    var go = function () { try { R.body.scrollTo({ top: R.body.scrollHeight, behavior: (instant === true || reduce) ? 'auto' : 'smooth' }); } catch (e) { R.body.scrollTop = R.body.scrollHeight; } };
    go(); if (instant !== true) setTimeout(go, 120);
  }

  /* chips */
  function paintChips() {
    R.chips.textContent = '';
    R.input.placeholder = t(S.flow === 'name' ? 'phName' : S.flow === 'addr' ? 'phAddr' : 'ph');
    var list;
    if (S.flow === 'name') list = [['cCancel', cancelFlow]];
    else if (S.flow === 'addr') {
      list = [];
      if (S.addr) list.push([null, function () { takeAddr(S.addr); }, t('cSaved', { a: S.addr })]);
      list.push(['cPickup', function () { takeAddr(''); }], ['cCancel', cancelFlow]);
    } else list = [['cRates', 'rates'], ['cOrder', 'order'], ['cDeliv', 'deliv'], ['cTime', 'time'], ['cLoc', 'loc'], ['cBulk', 'bulk'], ['cHuman', 'human']];
    list.forEach(function (c) {
      var label = c[2] || t(c[0]), b = el('button', 'k ' + fcText(label), label); b.type = 'button';
      b.addEventListener('click', function () {
        userSay(label);
        if (typeof c[1] === 'function') c[1](); else answer(c[1], label);
      });
      R.chips.appendChild(b);
    });
    R.chips.scrollLeft = 0;
  }

  /* order ki patti */
  var shownTotal = 0;
  function cartInfo() {
    var n = 0, total = 0;
    for (var id in S.cart) { var p = prod(id); if (p) { n++; total += p.price * S.cart[id]; } }
    return { n: n, total: total };
  }
  function paintCart(animate) {
    var c = cartInfo();
    if (!c.n || S.flow || S.sumUp) { R.cart.textContent = ''; R.cart.className = ''; shownTotal = c.total; return; }
    if (R.cart.className !== 'cb') {
      R.cart.className = 'cb'; R.cart.textContent = '';
      var ci = el('div', 'ci'); R.cartCount = el('span'); R.cartVal = el('span', 'cv'); ci.appendChild(R.cartCount); ci.appendChild(R.cartVal);
      R.cartBtn = el('button'); R.cartBtn.type = 'button';
      R.cartBtn.addEventListener('click', function () { userSay(R.cartBtn.textContent); checkout(); });
      R.cart.appendChild(ci); R.cart.appendChild(R.cartBtn);
      shownTotal = animate ? 0 : c.total;
    }
    R.cartCount.className = 'cc ' + fc(); R.cartCount.textContent = c.n === 1 ? t('item1') : t('items', { n: c.n });
    R.cartBtn.className = 'go ' + fc(); R.cartBtn.textContent = t('sendOrd');
    var from = shownTotal, to = c.total; shownTotal = to;
    if (!animate || reduce || from === to || !window.requestAnimationFrame) { R.cartVal.textContent = 'Rs ' + money(to); return; }
    var node = R.cartVal, t0 = Date.now();
    (function tick() {
      if (shownTotal !== to) return;
      var k = Math.min(1, (Date.now() - t0) / 380), e = 1 - Math.pow(1 - k, 3);
      node.textContent = 'Rs ' + money(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(tick);
    })();
  }
  function setQty(id, q) {
    q = +(+q).toFixed(2);
    if (q > 0) S.cart[id] = Math.min(q, 1000); else delete S.cart[id];
    S.sumUp = false; save();
    (steppers[id] || []).forEach(function (fn) { fn(true); });
    paintCart(true);
    try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
  }

  /* ------------------------------------------------------------------ */
  /* Paighamat                                                           */
  /* ------------------------------------------------------------------ */
  function stepper(p) {
    var box = el('div', 'q');
    function draw(bump) {
      var q = S.cart[p.id] || 0, name = S.lang === 'ur' ? p.ur : p.ro;
      box.textContent = '';
      if (!q) {
        var a = el('button', 'ad', '+'); a.type = 'button'; a.setAttribute('aria-label', t('add', { n: name }));
        a.addEventListener('click', function () { setQty(p.id, p.unit === 'l' ? Math.max(1, p.step) : p.step); });
        box.appendChild(a); return;
      }
      var sp = el('div', 'sp'), mi = el('button', '', '\u2212'), pl = el('button', '', '+'), qt = qtyText(p, q), v = el('span', 'qv ' + fcText(qt), qt);
      mi.type = pl.type = 'button'; mi.setAttribute('aria-label', t('less')); pl.setAttribute('aria-label', t('more'));
      mi.addEventListener('click', function () { setQty(p.id, (S.cart[p.id] || 0) - p.step); });
      pl.addEventListener('click', function () { setQty(p.id, (S.cart[p.id] || 0) + p.step); });
      if (bump) { sp.style.animation = 'none'; v.classList.add('bump'); }
      sp.appendChild(mi); sp.appendChild(v); sp.appendChild(pl); box.appendChild(sp);
    }
    (steppers[p.id] = steppers[p.id] || []).push(draw);
    draw(false);
    return box;
  }
  function actionBtn(a) {
    var n = el('a', 'bt ' + (a.k === 'wa' ? 'wa' : 'gh')), label;
    n.target = '_blank'; n.rel = 'noopener';
    if (a.k === 'wa') { label = t(a.l || 'waBtn'); n.href = waLink(a.x || t('waHi')); n.appendChild(icon(I.wa, { fill: 1, size: 20 })); n.appendChild(el('span', '', label)); n.classList.add(fc()); }
    else if (a.k === 'tel') { var ph = CONFIG.phones[a.i] || ''; n.href = 'tel:' + ph.replace(/\s+/g, ''); n.target = ''; n.appendChild(icon(I.tel, { size: 19 })); n.appendChild(el('span', 'ph', ph)); n.classList.add('la'); }
    else if (a.k === 'bill') { n.href = '/bill/'; n.target = ''; n.appendChild(el('span', '', t('billBtn'))); n.classList.add(fc()); }
    else return el('span', '');
    return n;
  }
  function renderMsg(m) {
    var n, f = fc();
    if (m.k === 't') {
      n = el('div', 'm ' + (m.r === 'u' ? 'us ' : 'bo ') + fcText(m.d), m.d);
      return n;
    }
    if (m.k === 'rates') {
      n = el('div', 'c');
      if (m.d.t) n.appendChild(el('div', 'ct ' + f, t(m.d.t)));
      if (m.d.n) n.appendChild(el('div', 'cn ' + f, t('ratesN')));
      var first = !m.d.t;
      m.d.ids.forEach(function (id) {
        var p = prod(id); if (!p) return;
        var row = el('div', 'row' + (first ? ' r0' : '')), left = el('div'); first = false;
        left.appendChild(el('span', 'pn ' + f, S.lang === 'ur' ? p.ur : p.ro));
        left.appendChild(el('span', 'pp ' + f, t('per', { p: money(p.price), u: unit(p) })));
        row.appendChild(left); row.appendChild(stepper(p)); n.appendChild(row);
      });
      return n;
    }
    if (m.k === 'calc' || m.k === 'sum') {
      var lang = m.k === 'sum' ? (m.d.lang || S.lang) : S.lang, lf = fc(lang), total = 0, lines = [];
      n = el('div', 'c');
      n.style.direction = lang === 'ur' ? 'rtl' : 'ltr';
      if (m.k === 'sum') n.appendChild(el('div', 'ct ' + lf, t('sumT', null, lang)));
      m.d.items.forEach(function (it) {
        var p = prod(it.id); if (!p) return;
        var amt = p.price * it.q; total += amt;
        var row = el('div', 'sl ' + lf), nm = (lang === 'ur' ? p.ur : p.ro) + ' \u00D7 ' + qtyText(p, it.q, lang);
        row.appendChild(el('span', '', nm)); row.appendChild(el('span', '', t('amt', { p: money(amt) }, lang)));
        n.appendChild(row);
        lines.push('\u2022 ' + (lang === 'ur' ? p.ur : p.ro) + ': ' + qtyText(p, it.q, lang) + ' = ' + t('amt', { p: money(amt) }, lang));
      });
      var tt = el('div', 'sl tt ' + lf); tt.appendChild(el('span', '', t('total', null, lang))); tt.appendChild(el('span', '', t('amt', { p: money(total) }, lang))); n.appendChild(tt);
      if (m.k === 'sum') {
        var addr = m.d.addr || t('pickup', null, lang);
        var a1 = el('div', 'sm ' + lf), a2 = el('div', 'sm ' + lf);
        a1.appendChild(document.createTextNode(t('sumName', null, lang) + ': ')); a1.appendChild(el('b', '', m.d.name));
        a2.appendChild(document.createTextNode(t('sumAddr', null, lang) + ': ')); a2.appendChild(el('b', '', addr));
        a1.style.marginTop = '8px'; n.appendChild(a1); n.appendChild(a2);
        var text = t('waHead', null, lang) + '\n\n' + lines.join('\n') + '\n\n' + t('total', null, lang) + ': ' + t('amt', { p: money(total) }, lang) +
          '\n' + t('sumName', null, lang) + ': ' + m.d.name + '\n' + t('sumAddr', null, lang) + ': ' + addr;
        var ac = el('div', 'ac'), b = el('a', 'bt wa ' + lf); b.href = waLink(text); b.target = '_blank'; b.rel = 'noopener';
        b.appendChild(icon(I.wa, { fill: 1, size: 20 })); b.appendChild(el('span', '', t('waOrder', null, lang)));
        b.addEventListener('click', function () {
          S.cart = {}; S.sumUp = false; save(); for (var id in steppers) steppers[id].forEach(function (fn) { fn(false); });
          paintCart(false);
          setTimeout(function () { bot([txt('sent')]); }, 900);
        });
        ac.appendChild(b); n.appendChild(ac);
        n.appendChild(el('div', 'cn ' + lf, t('sumN', null, lang)));
        n.lastChild.style.marginBottom = '8px';
      }
      return n;
    }
    if (m.k === 'act') {
      n = el('div', 'ac');
      m.d.forEach(function (a) { n.appendChild(actionBtn(a)); });
      return n;
    }
    return null;
  }
  function push(m, animate) {
    S.msgs.push(m); if (S.msgs.length > 60) S.msgs = S.msgs.slice(-40);
    save();
    var n = renderMsg(m);
    if (n) {
      if (animate !== false) n.classList.add('new');
      R.body.appendChild(n);
      if (n.offsetHeight > R.body.clientHeight - 24) {
        var top = n.offsetTop - R.body.offsetTop - 10;
        try { R.body.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { R.body.scrollTop = top; }
      } else toEnd();
    }
  }
  function txt(key, vars) { return { r: 'b', k: 't', d: t(key, vars) }; }
  function userSay(s) { push({ r: 'u', k: 't', d: s }); }
  function bot(list) {
    queue = queue.then(function () {
      return list.reduce(function (pr, m, i) {
        return pr.then(function () {
          return new Promise(function (res) {
            var len = m.k === 't' ? m.d.length : 30, wait = reduce ? 0 : Math.min(950, (i ? 260 : 420) + len * 7);
            var ty = el('div', 'ty new'); ty.appendChild(el('i')); ty.appendChild(el('i')); ty.appendChild(el('i'));
            R.body.appendChild(ty); toEnd();
            setTimeout(function () { if (ty.parentNode) ty.parentNode.removeChild(ty); push(m); res(); }, wait);
          });
        });
      }, Promise.resolve());
    });
    return queue;
  }

  /* ------------------------------------------------------------------ */
  /* Jawab                                                               */
  /* ------------------------------------------------------------------ */
  function allIds() { return CONFIG.products.map(function (p) { return p.id; }); }

  function answer(intent, raw) {
    switch (intent) {
      case 'rates': return bot([{ k: 'rates', d: { t: 'ratesT', n: 1, ids: allIds() } }]);
      case 'order': return cartInfo().n ? checkout() : bot([txt('empty'), { k: 'rates', d: { t: 'ratesT', ids: allIds() } }]);
      case 'deliv': return bot([txt('deliv')]);
      case 'time': var stx = t(status().key); return bot([txt('time', { s: S.lang === 'ro' ? stx.charAt(0).toLowerCase() + stx.slice(1) : stx })]);
      case 'loc': return bot([txt('loc')]);
      case 'bulk': return bot([txt('bulk'), { k: 'act', d: [{ k: 'wa', x: t('bulkWa') }] }]);
      case 'pure': return bot([txt('pure')]);
      case 'pay': return bot([txt('pay'), { k: 'act', d: [{ k: 'wa', x: t('payWa') }] }]);
      case 'bill': return bot([txt('bill'), { k: 'act', d: [{ k: 'bill' }] }]);
      case 'human': return bot([txt('human'), { k: 'act', d: [{ k: 'wa' }].concat(CONFIG.phones.map(function (_, i) { return { k: 'tel', i: i }; })) }]);
      case 'thanks': return bot([txt('thanks')]);
      case 'greet': return bot([txt('hello', { shop: shop() })]);
      default: return unsure(raw);
    }
  }
  function unsure(raw) {
    return bot([txt('unsure'), { k: 'act', d: [{ k: 'wa', l: 'askWa', x: raw || t('waHi') }] }]);
  }
  /* Asli AI. Naam, pata aur phone number AI ko nahi bheje jate. Masla ho to fallback (tayyar jawab). */
  function hide(s) {
    s = String(s);
    [S.name, S.addr].forEach(function (x) { if (x && x.length > 2) s = s.split(x).join('...'); });
    return s.replace(/[+\d][\d\s-]{8,}\d/g, '...');
  }
  function askAI(raw, fallback) {
    if (!CONFIG.aiEndpoint || !window.fetch) return fallback();
    queue = queue.then(function () {
      var hist = S.msgs.filter(function (m) { return m.k === 't' && m.d !== S.name && m.d !== S.addr; }).slice(-7, -1)
        .map(function (m) { return { role: m.r === 'u' ? 'user' : 'assistant', text: hide(m.d) }; });
      var rates = {}; CONFIG.products.forEach(function (p) { rates[p.id] = p.price; });
      var ctl = window.AbortController ? new AbortController() : null, timer = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
      var ty = el('div', 'ty new'); ty.appendChild(el('i')); ty.appendChild(el('i')); ty.appendChild(el('i')); R.body.appendChild(ty); toEnd();
      var done = function () { clearTimeout(timer); if (ty.parentNode) ty.parentNode.removeChild(ty); };
      var body = JSON.stringify({ message: hide(raw), rates: rates, history: hist });
      var call = function (n) { return fetch(CONFIG.aiEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctl ? ctl.signal : undefined, body: body }).catch(function (e) {
        if (n >= 3 || (e && e.name === 'AbortError')) throw e;      // connection toota: thora ruk kar dobara
        return new Promise(function (ok) { setTimeout(ok, n * 700); }).then(function () { return call(n + 1); });
      }); };
      return call(1).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
        var out = String((j && j.reply) || '').trim().slice(0, 900); if (!out) throw 0;
        done(); push({ r: 'b', k: 't', d: out });
        if (j.whatsapp) push({ r: 'b', k: 'act', d: [{ k: 'wa', l: 'askWa', x: raw }] });
        return true;
      }).catch(function () { done(); return false; });
    });
    return queue.then(function (ok) { if (!ok) return fallback(); });
  }
  /* Rate list, order, bill aur salam ke liye tayyar jawab (foran). Baqi asal sawal AI ke paas. */
  function wantsAI(p) {
    var n = p.tokens.length;
    if (/^(bill|human)$/.test(p.intent)) return n > 6;
    if (/^(greet|thanks)$/.test(p.intent)) return n > 4;
    if (p.items.length) return n > 3 && !(p.priceQ && n <= 6) && p.intent !== 'order';
    if (/^(rates|order)$/.test(p.intent)) return n > 5;
    if (/^(time|loc)$/.test(p.intent)) return n > 4;
    if (/^(bulk|pay|deliv|pure)$/.test(p.intent)) return n > 2;
    return true;
  }

  function handle(raw) {
    if (S.flow === 'name' || S.flow === 'addr') {
      if (/^(cancel|chhor|chor|rehne|nahi|نہیں|چھوڑ|رہنے)/i.test(raw.trim())) return cancelFlow();
      return S.flow === 'name' ? takeName(raw) : takeAddr(raw);
    }
    var p = parse(raw), withQty = p.items.filter(function (i) { return i.qty != null; });
    if (withQty.length) {
      if (p.priceQ) {
        return bot([txt('calc'), { k: 'calc', d: { items: withQty.map(function (i) { return { id: i.id, q: i.qty }; }) } },
          { k: 'rates', d: { ids: withQty.map(function (i) { return i.id; }) } }]);
      }
      var parts = withQty.map(function (i) { var pr = prod(i.id); S.cart[i.id] = Math.min(1000, +((S.cart[i.id] || 0) + i.qty).toFixed(2)); return (S.lang === 'ur' ? pr.ur : pr.ro) + ' ' + qtyText(pr, i.qty); });
      S.sumUp = false; save(); for (var id in steppers) steppers[id].forEach(function (fn) { fn(false); });
      paintCart(true);
      var out = [txt('added', { x: parts.join(S.lang === 'ur' ? '، ' : ', ') })];
      return bot(out);
    }
    if (wantsAI(p)) return askAI(raw, function () { return local(p, raw); });
    return local(p, raw);
  }
  function local(p, raw) {
    if (p.items.length && !/^(bulk|deliv|time|loc|bill|pay|pure|human)$/.test(p.intent)) {
      var ids = p.items.map(function (i) { return i.id; });
      var lead = [];
      if (ids.length === 1) { var one = prod(ids[0]); lead.push(txt('onePrice', { n: S.lang === 'ur' ? one.ur : one.ro, p: t('per', { p: money(one.price), u: unit(one) }) })); }
      return bot(lead.concat([{ k: 'rates', d: { ids: ids } }]));
    }
    return answer(p.intent, raw);
  }
  function submit() {
    var v = R.input.value.trim(); if (!v) return;
    R.input.value = ''; R.send.disabled = true;
    userSay(v); handle(v);
  }

  /* order bhejna */
  function checkout() {
    if (!cartInfo().n) return answer('order');
    if (S.name) { S.flow = 'addr'; paintChips(); paintCart(false); return bot([txt('askAddr', { n: S.name })]); }
    S.flow = 'name'; paintChips(); paintCart(false);
    return bot([txt('askName')]);
  }
  function takeName(v) {
    S.name = v.replace(/\s+/g, ' ').trim().slice(0, 60); save();
    S.flow = 'addr'; paintChips();
    return bot([txt('askAddr', { n: S.name })]);
  }
  function takeAddr(v) {
    var a = String(v || '').replace(/\s+/g, ' ').trim().slice(0, 220);
    if (a) S.addr = a;
    S.flow = null; S.sumUp = true; save(); paintChips();
    var items = []; for (var id in S.cart) if (prod(id)) items.push({ id: id, q: S.cart[id] });
    return bot([{ k: 'sum', d: { items: items, name: S.name, addr: a, lang: S.lang } }]).then(function () { paintCart(false); });
  }
  function cancelFlow() { S.flow = null; paintChips(); paintCart(false); return bot([txt('cancel')]); }

  /* ------------------------------------------------------------------ */
  /* Kholna aur band karna                                               */
  /* ------------------------------------------------------------------ */
  function showTeaser() {
    var seen = false; try { seen = sessionStorage.getItem('rams_teaser') === '1'; } catch (e) {}
    if (S.open || seen || S.msgs.length) return;
    var s = t('teaser'), n = el('div', 't ' + fcText(s), s), x = el('button', 'tx'); x.type = 'button'; x.setAttribute('aria-label', t('close')); x.appendChild(icon(I.x, { size: 16, w: 2 }));
    n.style.direction = isUr(s) ? 'rtl' : 'ltr';
    var gone = function () { if (n.parentNode) n.parentNode.removeChild(n); try { sessionStorage.setItem('rams_teaser', '1'); } catch (e) {} };
    x.addEventListener('click', function (e) { e.stopPropagation(); gone(); });
    n.addEventListener('click', function () { gone(); open(); });
    n.appendChild(x); root.insertBefore(n, R.launch); R.teaser = n;
    setTimeout(gone, 12000);
  }
  function open() {
    if (S.open) return; S.open = true; loadFonts();
    lastFocus = document.activeElement;
    root.classList.add('open'); R.panel.setAttribute('aria-hidden', 'false'); R.launch.setAttribute('aria-expanded', 'true'); R.launch.setAttribute('aria-label', t('close'));
    if (R.teaser && R.teaser.parentNode) { R.teaser.parentNode.removeChild(R.teaser); try { sessionStorage.setItem('rams_teaser', '1'); } catch (e) {} }
    if (mqMobile.matches) { prevOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; }
    paintStatus(); toEnd(true);
    if (!S.msgs.length) setTimeout(function () { bot([txt('hello', { shop: shop() })]); }, 260);
    setTimeout(function () { try { if (mqMobile.matches) R.panel.focus({ preventScroll: true }); else R.input.focus({ preventScroll: true }); } catch (e) {} }, 380);
  }
  function close() {
    if (!S.open) return; S.open = false;
    root.classList.remove('open'); R.panel.setAttribute('aria-hidden', 'true'); R.launch.setAttribute('aria-expanded', 'false'); R.launch.setAttribute('aria-label', t('openLbl'));
    if (prevOverflow !== null) { document.documentElement.style.overflow = prevOverflow; prevOverflow = null; }
    try { R.input.blur(); (lastFocus && lastFocus.focus ? lastFocus : R.launch).focus({ preventScroll: true }); } catch (e) {}
  }
  function reset() {
    S.msgs = []; S.cart = {}; S.flow = null; save(); paintAll();
    if (S.open) bot([txt('hello', { shop: shop() })]);
  }

  window.RamsChat = { open: open, close: close, reset: reset, parse: parse, config: CONFIG };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
