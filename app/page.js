"use client";
import { useMemo, useState } from "react";

/* Demo rates — Egypt, 29 Dec 2026 close (Youm7). Labelled approximate everywhere. */
const RATES = { 24: 6389, 21: 5590, 18: 4791 };
const POUND = 44720;

const PIECES = [
  { id: "p1", type: "necklace", cat: "necklaces", ar: "كوليه الأميرة", en: "Princess Necklace", karat: 21, weight: 3.2, making: 180, noteAr: "الأكثر طلبًا — خفيف وأنيق", noteEn: "Best seller — light & elegant" },
  { id: "p2", type: "bracelet", cat: "bracelets", ar: "إنسيال عيار 18", en: "18K Bracelet", karat: 18, weight: 6.5, making: 220, noteAr: "شغل إيطالي", noteEn: "Italian finish" },
  { id: "p3", type: "ring", cat: "rings", ar: "خاتم التاج", en: "Crown Ring", karat: 21, weight: 4.1, making: 200, noteAr: "توقيع الدار", noteEn: "House signature" },
  { id: "p4", type: "earring", cat: "earrings", ar: "حلق مسكر", en: "Sweet Earrings", karat: 21, weight: 3.0, making: 160, noteAr: "وزن خفيف، حضور كبير", noteEn: "Light weight, big presence" },
  { id: "p5", type: "coin", cat: "coins", ar: "جنيه ذهب", en: "Gold Pound", karat: 21, weight: 8, making: 65, noteAr: "للادخار والهدايا", noteEn: "For saving & gifting" },
  { id: "p6", type: "bar", cat: "coins", ar: "سبيكة 10 جرام", en: "10g Gold Bar", karat: 24, weight: 10, making: 45, noteAr: "عيار 24 نقي", noteEn: "Pure 24K" },
  { id: "p7", type: "necklace", cat: "necklaces", ar: "سلسلة حرفك ذهب", en: "Initial Letter Chain", karat: 18, weight: 1.4, making: 250, noteAr: "هدية شخصية", noteEn: "A personal gift" },
  { id: "p8", type: "bracelet", cat: "bracelets", ar: "غويشة الخزنة", en: "Vault Bangle", karat: 21, weight: 12.8, making: 140, noteAr: "قطعة استثمارية", noteEn: "An investment piece" },
];

const T = {
  ar: {
    dir: "rtl", demo: "نسخة تجريبية للعرض — ليست الموقع الرسمي", approx: "أسعار تقريبية للعرض (29 ديسمبر 2026) — السعر النهائي يُثبَّت عند تأكيد الطلب",
    tagline: "مع أميرة الدهب… هتشوفي الدهب بطريقة تانية", brand: "أميرة الدهب", sub: "AMIRA ALDAHAB",
    nav: ["الحاسبة", "التشكيلة", "بيع دهبك", "الفروع"], cart: "الخزنة", egp: "ج.م", gram: "جرام", karat: "عيار",
    heroK: "مكتب السبائك — سعر لحظي، حساب واضح", heroH: "اعرفي سعر قطعتك قبل ما تسألي",
    heroP: "الوزن × سعر العيار + المصنعية = الإجمالي. من غير رسائل، من غير انتظار، ومن غير صفحات مزيفة تستغل الاسم.",
    calc: "حاسبة الذهب", weight: "الوزن (جرام)", making: "المصنعية للجرام (ج.م)", goldVal: "قيمة الذهب", makingVal: "المصنعية", total: "الإجمالي التقريبي",
    shop: "تشكيلة الخزنة", shopP: "كل قطعة بحاسبتها: عدّلي الوزن وشوفي السعر يتغير لحظيًا.", add: "أضف للخزنة", added: "اتضافت ✓",
    adjust: "عدّلي الوزن", perPiece: "حاسبة القطعة", demoImg: "صورة تجريبية",
    cats: { all: "الكل", necklaces: "كوليهات", bracelets: "إنسيالات وغوايش", rings: "خواتم", earrings: "حلقان", coins: "جنيهات وسبائك" },
    sellH: "بيعي دهبك عندنا", sellP: "تقدير فوري لقيمة قطعتك بسعر اليوم التقريبي. التقييم النهائي في الفرع بعد الفحص والوزن.",
    sellEst: "القيمة التقديرية", branches: "فروعنا", official: "القنوات الرسمية فقط",
    officialP: "مواقع كتير بتستغل اسم أميرة الدهب (منح، استثمار، دفع بالعملات الرقمية). إحنا ملناش غير القنوات دي — وأي موقع رسمي مستقبلي هيتعلن هنا ومنها بس.",
    checkout: "إتمام الطلب", empty: "خزنتك فاضية — اختاري قطعة من التشكيلة", subtotal: "المجموع", delivery: "التوصيل المؤمّن", free: "استلام من الفرع — مجانًا", deliveryFee: "توصيل مؤمّن داخل القاهرة والجيزة",
    name: "الاسم بالكامل", email: "البريد الإلكتروني", phone: "رقم الموبايل", city: "المدينة / الحي", address: "العنوان بالتفصيل", location: "رابط اللوكيشن (اختياري)", notes: "ملاحظات (اختياري)",
    pay: "طريقة الدفع", payOpts: [["cod", "الدفع عند الاستلام"], ["card", "كارت عند الاستلام"], ["transfer", "تحويل بنكي / إنستاباي"], ["pickup", "الدفع في الفرع عند الاستلام"]],
    fulfill: "الاستلام", fulfillOpts: [["delivery", "توصيل مؤمّن"], ["october", "استلام — فرع أكتوبر"], ["nasr", "استلام — فرع مدينة نصر"]],
    place: "تأكيد الطلب", required: "من فضلك كمّلي الحقول المطلوبة بشكل صحيح", back: "رجوع للتشكيلة", remove: "حذف", qty: "الكمية",
    confirmH: "اتسجّل طلبك في الخزنة", confirmP: "ده تأكيد تجريبي — لم يتم خصم أي مبلغ. في الموقع الرسمي هيوصلك تأكيد بالإيميل والموبايل والسعر هيتثبّت لحظة التأكيد.",
    orderNo: "رقم الطلب", newOrder: "طلب جديد", faq: "أسئلة بتتكرر",
    faqs: [["السعر بيتغير؟", "سعر الذهب بيتحرك يوميًا. هنا السعر تقريبي للعرض، وفي الموقع الرسمي السعر بيتثبّت عند تأكيد الطلب ومبيتغيرش بعده."], ["التوصيل آمن لقطعة غالية؟", "التوصيل مؤمّن ومغلّف بشكل آمن مع إثبات استلام، أو استلمي بنفسك من فرع أكتوبر أو مدينة نصر."], ["أقدر أبيع دهبي القديم؟", "أيوه، بنشتري وبنبيع. الحاسبة فوق بتديكي تقدير، والتقييم النهائي في الفرع بعد الفحص."], ["إزاي أعرف الصفحة الرسمية؟", "القنوات الرسمية مكتوبة في قسم «القنوات الرسمية فقط» تحت. أي موقع بيطلب دفع بالعملات الرقمية أو منح مالية مش إحنا."]],
    b1: "الفرع الرئيسي — أكتوبر", b1a: "الحصري، مول زمزم، بجوار إيتوال، أمام مسجد الحصري", b1h: "1:30 ظهرًا – 1 ليلًا (الجمعة من 2 ظهرًا)",
    b2: "الفرع الثاني — مدينة نصر", b2a: "مصطفى النحاس، عمارة 24، بجوار كنتاكي", b2h: "1 ظهرًا – 1 ليلًا (الجمعة من 2 ظهرًا)", map: "اللوكيشن على الخريطة",
    pound: "الجنيه الذهب", footer: "نسخة عرض تجريبية صُممت لتوضيح فكرة متجر رسمي — ليست تابعة رسميًا لأميرة الدهب بعد. الأسعار تقريبية والصور تجريبية.",
  },
  en: {
    dir: "ltr", demo: "Concept demo — not the official website", approx: "Approximate demo rates (29 Dec 2026) — final price locked at order confirmation",
    tagline: "With Amira Aldahab, you see gold differently", brand: "Amira Aldahab", sub: "أميرة الدهب",
    nav: ["Calculator", "Collection", "Sell Your Gold", "Branches"], cart: "Vault", egp: "EGP", gram: "g", karat: "K",
    heroK: "The Bullion Desk — live rate, clear maths", heroH: "Know your piece's price before you ask",
    heroP: "Weight × karat rate + making charge (مصنعية) = total. No DMs, no waiting, no impersonator sites abusing the name.",
    calc: "Gold Calculator", weight: "Weight (grams)", making: "Making charge / gram (EGP)", goldVal: "Gold value", makingVal: "Making (مصنعية)", total: "Approximate total",
    shop: "The Vault Collection", shopP: "Every piece carries its own calculator: adjust the weight and watch the price move.", add: "Add to Vault", added: "Added ✓",
    adjust: "Adjust weight", perPiece: "Piece calculator", demoImg: "Demo imagery",
    cats: { all: "All", necklaces: "Necklaces", bracelets: "Bracelets & Bangles", rings: "Rings", earrings: "Earrings", coins: "Pounds & Bars" },
    sellH: "Sell your gold to us", sellP: "An instant estimate at today's approximate rate. Final valuation in-branch after assay and weighing.",
    sellEst: "Estimated value", branches: "Our Branches", official: "Official Channels Only",
    officialP: "Many sites abuse the Amira Aldahab name (grants, investment schemes, crypto payments). These are our only channels — any future official site will be announced here and through them alone.",
    checkout: "Checkout", empty: "Your vault is empty — pick a piece from the collection", subtotal: "Subtotal", delivery: "Insured delivery", free: "Branch pickup — free", deliveryFee: "Insured delivery in Cairo & Giza",
    name: "Full name", email: "Email", phone: "Mobile number", city: "City / District", address: "Detailed address", location: "Location link (optional)", notes: "Notes (optional)",
    pay: "Payment method", payOpts: [["cod", "Cash on delivery"], ["card", "Card on delivery"], ["transfer", "Bank transfer / InstaPay"], ["pickup", "Pay in branch on pickup"]],
    fulfill: "Fulfilment", fulfillOpts: [["delivery", "Insured delivery"], ["october", "Pickup — October branch"], ["nasr", "Pickup — Nasr City branch"]],
    place: "Place Order", required: "Please complete the required fields correctly", back: "Back to collection", remove: "Remove", qty: "Qty",
    confirmH: "Your order is in the vault", confirmP: "This is a demo confirmation — no payment was taken. On the official store you'd get email + mobile confirmation with the price locked at confirmation.",
    orderNo: "Order number", newOrder: "New order", faq: "Frequent Questions",
    faqs: [["Does the price change?", "Gold moves daily. Prices here are approximate for demo; on the official store your price locks at confirmation and never changes after."], ["Is delivery safe for a high-value piece?", "Insured, securely sealed delivery with proof of receipt — or pick up yourself in October or Nasr City."], ["Can I sell my old gold?", "Yes, we buy and sell. The calculator gives an estimate; final valuation happens in-branch after assay."], ["How do I spot the real page?", "Official channels are listed below. Any site asking for crypto payment or offering grants is not us."]],
    b1: "Main Branch — October", b1a: "El Hosary, Zamzam Mall, beside Étoile, opposite El Hosary Mosque", b1h: "1:30pm – 1am (Fri from 2pm)",
    b2: "Second Branch — Nasr City", b2a: "Mostafa El Nahas St., building 24, beside KFC", b2h: "1pm – 1am (Fri from 2pm)", map: "Open in Maps",
    pound: "Gold Pound", footer: "Concept demo built to show an official-store idea — not yet officially affiliated with Amira Aldahab. Prices approximate, imagery is demo line-art.",
  },
};

const fmt = (n) => Math.round(n).toLocaleString("en-US");
const priceOf = (p, w) => w * RATES[p.karat] + w * p.making;

function Art({ type, big }) {
  const s = { fill: "none", stroke: "url(#gold)", strokeWidth: big ? 2.4 : 3, strokeLinecap: "round" };
  const paths = {
    necklace: <><path d="M30 18 Q100 128 170 18" {...s} /><path d="M44 18 Q100 104 156 18" {...s} opacity=".55" /><circle cx="100" cy="112" r="15" {...s} /><path d="M100 97 l0 -14 M92 112 l8 -7 8 7 -8 9 z" {...s} /></>,
    bracelet: <><ellipse cx="100" cy="78" rx="62" ry="46" {...s} /><ellipse cx="100" cy="78" rx="48" ry="34" {...s} opacity=".55" /><circle cx="100" cy="124" r="9" {...s} /><circle cx="48" cy="52" r="5" {...s} /><circle cx="152" cy="52" r="5" {...s} /></>,
    ring: <><circle cx="100" cy="94" r="42" {...s} /><circle cx="100" cy="94" r="32" {...s} opacity=".5" /><path d="M82 52 L92 30 L108 30 L118 52 L100 66 Z" {...s} /><path d="M82 52 H118 M92 30 L100 66 L108 30" {...s} opacity=".7" /></>,
    earring: <><circle cx="72" cy="34" r="8" {...s} /><path d="M72 42 q-16 34 0 58 q16 -24 0 -58 M72 100 l-10 22 M72 100 l10 22" {...s} /><circle cx="128" cy="34" r="8" {...s} /><path d="M128 42 q-16 34 0 58 q16 -24 0 -58 M128 100 l-10 22 M128 100 l10 22" {...s} /></>,
    coin: <><circle cx="100" cy="76" r="52" {...s} /><circle cx="100" cy="76" r="41" {...s} opacity=".55" /><path d="M78 92 L92 58 L100 78 L108 58 L122 92 M84 80 H116" {...s} /></>,
    bar: <><path d="M52 108 L68 52 H132 L148 108 Z" {...s} /><path d="M68 52 L80 108 M132 52 L120 108 M62 80 H138" {...s} opacity=".6" /><path d="M90 66 h20" {...s} /></>,
  };
  return (
    <svg viewBox="0 0 200 150" className="art" aria-hidden="true">
      <defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6e27a" /><stop offset=".5" stopColor="#c9a227" /><stop offset="1" stopColor="#8a6d14" /></linearGradient></defs>
      {paths[type]}
    </svg>
  );
}

export default function Page() {
  const [lang, setLang] = useState("ar");
  const t = T[lang];
  const [karat, setKarat] = useState(21);
  const [weight, setWeight] = useState(5);
  const [making, setMaking] = useState(180);
  const [sellK, setSellK] = useState(21);
  const [sellW, setSellW] = useState(10);
  const [cat, setCat] = useState("all");
  const [weights, setWeights] = useState({});
  const [openCalc, setOpenCalc] = useState(null);
  const [cart, setCart] = useState([]);
  const [view, setView] = useState("shop"); // shop | checkout | done
  const [drawer, setDrawer] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", city: "", address: "", location: "", notes: "", pay: "cod", fulfill: "delivery" });
  const [err, setErr] = useState("");
  const [order, setOrder] = useState(null);
  const [flash, setFlash] = useState("");

  const goldVal = weight * RATES[karat], makingVal = weight * making;
  const cartCount = cart.reduce((a, c) => a + c.qty, 0);
  const subtotal = cart.reduce((a, c) => a + c.unit * c.qty, 0);
  const deliveryFee = form.fulfill === "delivery" && cart.length ? 250 : 0;
  const shown = useMemo(() => PIECES.filter((p) => cat === "all" || p.cat === cat), [cat]);

  const add = (p) => {
    const w = weights[p.id] ?? p.weight;
    const key = p.id + "-" + w;
    setCart((c) => {
      const ex = c.find((x) => x.key === key);
      if (ex) return c.map((x) => (x.key === key ? { ...x, qty: x.qty + 1 } : x));
      return [...c, { key, id: p.id, type: p.type, ar: p.ar, en: p.en, karat: p.karat, weight: w, unit: priceOf(p, w), qty: 1 }];
    });
    setFlash(p.id); setTimeout(() => setFlash(""), 1400);
  };

  const place = () => {
    const ok = form.name.trim().length >= 3 && /.+@.+\..+/.test(form.email) && form.phone.replace(/\D/g, "").length >= 10 &&
      (form.fulfill !== "delivery" || (form.city.trim() && form.address.trim()));
    if (!ok) { setErr(t.required); return; }
    setErr("");
    setOrder({ no: "AD-2026-" + Math.floor(1000 + Math.random() * 9000), items: cart, total: subtotal + deliveryFee, form });
    setCart([]); setView("done"); window.scrollTo({ top: 0 });
  };

  const F = (k) => ({ value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) });

  return (
    <div dir={t.dir} lang={lang} className="wrap">
      <div className="ticker">
        <span>24{t.karat} <b>{fmt(RATES[24])}</b></span><span>21{t.karat} <b>{fmt(RATES[21])}</b></span>
        <span>18{t.karat} <b>{fmt(RATES[18])}</b></span><span>{t.pound} <b>{fmt(POUND)}</b></span>
        <span className="tick-note">{t.approx}</span>
      </div>

      <header className="head">
        <a className="logo" href="#top" onClick={() => setView("shop")}>
          <span className="crown">♛</span>
          <span><strong>{t.brand}</strong><small>{t.sub}</small></span>
        </a>
        <nav className="nav">
          <a href="#calc">{t.nav[0]}</a><a href="#shop">{t.nav[1]}</a><a href="#sell">{t.nav[2]}</a><a href="#branches">{t.nav[3]}</a>
        </nav>
        <div className="head-actions">
          <button className="lang" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{lang === "ar" ? "EN" : "عربي"}</button>
          <button className="cartbtn" onClick={() => setDrawer(true)}>🔐 {t.cart} {cartCount > 0 && <em>{cartCount}</em>}</button>
        </div>
      </header>
      <div className="demo-strip">{t.demo} · {t.tagline}</div>

      {view === "done" && order ? (
        <main className="confirm" id="top">
          <div className="seal">♛</div>
          <h1>{t.confirmH}</h1>
          <p className="order-no">{t.orderNo}: <b dir="ltr">{order.no}</b></p>
          <p>{t.confirmP}</p>
          <div className="summary">
            {order.items.map((c) => (
              <div key={c.key} className="srow"><span>{lang === "ar" ? c.ar : c.en} — {c.weight}{t.gram} · {c.karat}{t.karat} × {c.qty}</span><b>{fmt(c.unit * c.qty)} {t.egp}</b></div>
            ))}
            <div className="srow total-row"><span>{t.total}</span><b>{fmt(order.total)} {t.egp}</b></div>
            <div className="srow"><span>{t.name}</span><span>{order.form.name} · <span dir="ltr">{order.form.phone}</span></span></div>
            <div className="srow"><span>{t.pay}</span><span>{t.payOpts.find((o) => o[0] === order.form.pay)?.[1]}</span></div>
            <div className="srow"><span>{t.fulfill}</span><span>{t.fulfillOpts.find((o) => o[0] === order.form.fulfill)?.[1]}</span></div>
          </div>
          <button className="gold-btn" onClick={() => setView("shop")}>{t.newOrder}</button>
        </main>
      ) : view === "checkout" ? (
        <main className="checkout" id="top">
          <button className="linkbtn" onClick={() => setView("shop")}>← {t.back}</button>
          <h1>{t.checkout}</h1>
          {cart.length === 0 ? <p className="empty">{t.empty}</p> : (
            <div className="co-grid">
              <form className="co-form" onSubmit={(e) => { e.preventDefault(); place(); }}>
                <label>{t.name} *<input required {...F("name")} autoComplete="name" /></label>
                <label>{t.email} *<input required type="email" dir="ltr" {...F("email")} autoComplete="email" /></label>
                <label>{t.phone} *<input required type="tel" dir="ltr" placeholder="01xxxxxxxxx" {...F("phone")} autoComplete="tel" /></label>
                <fieldset><legend>{t.fulfill}</legend>
                  {t.fulfillOpts.map(([v, l]) => <label key={v} className="radio"><input type="radio" name="fulfill" checked={form.fulfill === v} onChange={() => setForm({ ...form, fulfill: v })} /> {l}</label>)}
                </fieldset>
                {form.fulfill === "delivery" && <>
                  <label>{t.city} *<input required {...F("city")} /></label>
                  <label>{t.address} *<input required {...F("address")} autoComplete="street-address" /></label>
                  <label>{t.location}<input dir="ltr" placeholder="https://maps.app.goo.gl/…" {...F("location")} /></label>
                </>}
                <fieldset><legend>{t.pay}</legend>
                  {t.payOpts.map(([v, l]) => <label key={v} className="radio"><input type="radio" name="pay" checked={form.pay === v} onChange={() => setForm({ ...form, pay: v })} /> {l}</label>)}
                </fieldset>
                <label>{t.notes}<textarea rows="2" {...F("notes")} /></label>
                {err && <p className="err">{err}</p>}
                <button className="gold-btn big" type="submit">{t.place} — {fmt(subtotal + deliveryFee)} {t.egp}</button>
                <p className="fine">{t.approx}</p>
              </form>
              <aside className="summary">
                {cart.map((c) => (
                  <div key={c.key} className="srow"><span>{lang === "ar" ? c.ar : c.en} — {c.weight}{t.gram} · {c.karat}{t.karat} × {c.qty}</span><b>{fmt(c.unit * c.qty)} {t.egp}</b></div>
                ))}
                <div className="srow"><span>{t.subtotal}</span><b>{fmt(subtotal)} {t.egp}</b></div>
                <div className="srow"><span>{form.fulfill === "delivery" ? t.deliveryFee : t.free}</span><b>{deliveryFee ? fmt(deliveryFee) + " " + t.egp : "0"}</b></div>
                <div className="srow total-row"><span>{t.total}</span><b>{fmt(subtotal + deliveryFee)} {t.egp}</b></div>
              </aside>
            </div>
          )}
        </main>
      ) : (
        <main id="top">
          <section className="hero" id="calc">
            <div className="hero-copy">
              <p className="kicker">{t.heroK}</p>
              <h1>{t.heroH}</h1>
              <p className="lede">{t.heroP}</p>
              <div className="vault-ring"><Art type="coin" big /><span className="ring-label">21{t.karat} · {fmt(RATES[21])} {t.egp}/{t.gram}</span></div>
            </div>
            <div className="desk">
              <h2>⚖ {t.calc}</h2>
              <div className="chips">
                {[18, 21, 24].map((k) => <button key={k} className={karat === k ? "chip on" : "chip"} onClick={() => setKarat(k)}>{k}{t.karat} · {fmt(RATES[k])}</button>)}
              </div>
              <label className="slider">{t.weight}: <b>{weight}</b>
                <input type="range" min="0.5" max="50" step="0.1" value={weight} onChange={(e) => setWeight(+e.target.value)} />
                <input type="number" min="0.1" step="0.1" value={weight} onChange={(e) => setWeight(Math.max(0, +e.target.value || 0))} />
              </label>
              <label className="slider">{t.making}: <b>{making}</b>
                <input type="range" min="0" max="600" step="10" value={making} onChange={(e) => setMaking(+e.target.value)} />
                <input type="number" min="0" step="10" value={making} onChange={(e) => setMaking(Math.max(0, +e.target.value || 0))} />
              </label>
              <div className="breakdown">
                <div><span>{weight}{t.gram} × {fmt(RATES[karat])} ({t.goldVal})</span><b>{fmt(goldVal)} {t.egp}</b></div>
                <div><span>{weight}{t.gram} × {making} ({t.makingVal})</span><b>{fmt(makingVal)} {t.egp}</b></div>
                <div className="grand"><span>{t.total}</span><b>{fmt(goldVal + makingVal)} {t.egp}</b></div>
              </div>
              <p className="fine">{t.approx}</p>
            </div>
          </section>

          <section className="official">
            <h2>🛡 {t.official}</h2><p>{t.officialP}</p>
            <div className="channels">
              <a href="https://www.instagram.com/amira_aldahab/" target="_blank" rel="noreferrer">Instagram @amira_aldahab</a>
              <a href="https://www.facebook.com/Amira.Aldahab" target="_blank" rel="noreferrer">Facebook أميرة الدهب</a>
              <a href="https://www.tiktok.com/@amira_aldahab" target="_blank" rel="noreferrer">TikTok @amira_aldahab</a>
              <a href="https://t.me/amiraeldahab2024" target="_blank" rel="noreferrer">Telegram</a>
            </div>
          </section>

          <section id="shop" className="shop">
            <h2>{t.shop}</h2><p className="lede">{t.shopP}</p>
            <div className="chips cats">
              {Object.entries(t.cats).map(([v, l]) => <button key={v} className={cat === v ? "chip on" : "chip"} onClick={() => setCat(v)}>{l}</button>)}
            </div>
            <div className="grid">
              {shown.map((p) => {
                const w = weights[p.id] ?? p.weight;
                return (
                  <article key={p.id} className="card">
                    <div className="plate"><Art type={p.type} /><span className="plate-tag">{t.demoImg}</span><span className="plate-k">{p.karat}{t.karat}</span></div>
                    <h3>{lang === "ar" ? p.ar : p.en}</h3>
                    <p className="note">{lang === "ar" ? p.noteAr : p.noteEn} · {w}{t.gram} · {t.makingVal} {p.making}/{t.gram}</p>
                    <p className="price">{fmt(priceOf(p, w))} <small>{t.egp}</small></p>
                    <button className="linkbtn" onClick={() => setOpenCalc(openCalc === p.id ? null : p.id)}>⚖ {t.perPiece}</button>
                    {openCalc === p.id && (
                      <div className="mini-calc">
                        <label>{t.adjust}: <b>{w}{t.gram}</b>
                          <input type="range" min="0.5" max="30" step="0.1" value={w} onChange={(e) => setWeights({ ...weights, [p.id]: +e.target.value })} />
                        </label>
                        <div><span>{t.goldVal}</span><b>{fmt(w * RATES[p.karat])}</b></div>
                        <div><span>{t.makingVal}</span><b>{fmt(w * p.making)}</b></div>
                        <div className="grand"><span>{t.total}</span><b>{fmt(priceOf(p, w))} {t.egp}</b></div>
                      </div>
                    )}
                    <button className="gold-btn" onClick={() => add(p)}>{flash === p.id ? t.added : t.add}</button>
                  </article>
                );
              })}
            </div>
            <p className="fine center">{t.approx}</p>
          </section>

          <section id="sell" className="sell">
            <div><h2>{t.sellH}</h2><p className="lede">{t.sellP}</p></div>
            <div className="desk small">
              <div className="chips">{[18, 21, 24].map((k) => <button key={k} className={sellK === k ? "chip on" : "chip"} onClick={() => setSellK(k)}>{k}{t.karat}</button>)}</div>
              <label className="slider">{t.weight}: <b>{sellW}</b>
                <input type="range" min="1" max="100" step="0.5" value={sellW} onChange={(e) => setSellW(+e.target.value)} />
              </label>
              <div className="breakdown"><div className="grand"><span>{t.sellEst}</span><b>{fmt(sellW * RATES[sellK])} {t.egp}</b></div></div>
              <p className="fine">{t.approx}</p>
            </div>
          </section>

          <section id="branches" className="branches">
            <h2>{t.branches}</h2>
            <div className="branch-grid">
              <article className="branch"><h3>♛ {t.b1}</h3><p>{t.b1a}</p><p>🕐 {t.b1h}</p><a href="https://maps.app.goo.gl/u5E5VDRMQZQkcq6o9" target="_blank" rel="noreferrer">{t.map} ↗</a></article>
              <article className="branch"><h3>♛ {t.b2}</h3><p>{t.b2a}</p><p>🕐 {t.b2h}</p><a href="https://maps.app.goo.gl/oPPYFJkiddMgFqSc9" target="_blank" rel="noreferrer">{t.map} ↗</a></article>
            </div>
          </section>

          <section className="faq">
            <h2>{t.faq}</h2>
            {t.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </section>
        </main>
      )}

      {drawer && (
        <div className="overlay" onClick={() => setDrawer(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head"><h2>🔐 {t.cart}</h2><button className="linkbtn" onClick={() => setDrawer(false)}>✕</button></div>
            {cart.length === 0 ? <p className="empty">{t.empty}</p> : <>
              {cart.map((c) => (
                <div key={c.key} className="cart-row">
                  <div className="thumb"><Art type={c.type} /></div>
                  <div className="cart-info">
                    <strong>{lang === "ar" ? c.ar : c.en}</strong>
                    <small>{c.weight}{t.gram} · {c.karat}{t.karat} · {fmt(c.unit)} {t.egp}</small>
                    <div className="qty">
                      <button onClick={() => setCart(cart.map((x) => x.key === c.key ? { ...x, qty: Math.max(1, x.qty - 1) } : x))}>−</button>
                      <span>{c.qty}</span>
                      <button onClick={() => setCart(cart.map((x) => x.key === c.key ? { ...x, qty: x.qty + 1 } : x))}>+</button>
                      <button className="linkbtn danger" onClick={() => setCart(cart.filter((x) => x.key !== c.key))}>{t.remove}</button>
                    </div>
                  </div>
                  <b>{fmt(c.unit * c.qty)}</b>
                </div>
              ))}
              <div className="srow total-row"><span>{t.subtotal}</span><b>{fmt(subtotal)} {t.egp}</b></div>
              <button className="gold-btn big" onClick={() => { setDrawer(false); setView("checkout"); window.scrollTo({ top: 0 }); }}>{t.checkout}</button>
              <p className="fine">{t.approx}</p>
            </>}
          </aside>
        </div>
      )}

      <footer><p>♛ {t.brand} — {t.tagline}</p><p className="fine">{t.footer}</p></footer>
    </div>
  );
}
