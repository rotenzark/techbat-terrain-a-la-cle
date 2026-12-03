/* PLUMBING_V 5 — Bespoke Studio · meccanica invisibile canonica.
   ────────────────────────────────────────────────────────────────
   CONFINE (inviolabile): questo file contiene SOLO plumbing — la meccanica
   che il visitatore non percepisce come design. NIENTE markup di sezioni,
   NIENTE stile, NIENTE struttura: concept, griglia, tipografia, hero e
   animazioni-firma si progettano DA ZERO per ogni cliente (GATE #3).
   Se qui dentro scivola del layout, questo diventa il nuovo scheletro
   condiviso — cioè il difetto "copia-incolla" che il metodo combatte.

   Come si usa: si COPIA nella cartella js/ del sito e si adatta la sola
   costante SITE. Le animazioni-firma del sito si scrivono nel proprio
   main.js DOPO questo file (o in coda a questo file, sotto il marcatore).
   Ogni bug nuovo si corregge QUI (bump PLUMBING_V + changelog nel README)
   e poi nel sito: mai il contrario.

   Fix già incorporati (non rimuovere):
   - ScrollTrigger registrato SUBITO allo script load, MAI dentro l'intro
     o un setTimeout (bug APF #5 del 16/7: race col watchdog → sezioni
     che sparivano allo scroll).
   - Reveal con once:true (niente re-animazioni da zero ri-scorrendo).
   - Watchdog 1,5s che forza visibile e UCCIDE i trigger non scattati.
   - Lightbox su [hidden] + override CSS !important (bug: display:flex
     batteva [hidden] e la lightbox restava visibile).
   - Foto-contenuto MAI lazy (regola workflow §8): il plumbing non tocca
     il loading, ma il lint lo verifica.
   - Orari Europe/Rome con finestre multiple e scavalco di mezzanotte
     (pattern Il Cavallante 18:00–00:30).
   - V5 (3/12/2026, TECHBAT SUCCÈS, siti in francese): la lingua del DOM
     non è più per forza l'italiano. SITE.BASE_LANG (default 'it') è la
     lingua scritta nell'HTML, senza dizionario; prima 'it' era fisso in
     setLang, nell'anello del toggle e nel ripristino da localStorage, e un
     sito francese tornava dall'inglese con <html lang="it">. */

(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) root.classList.add('reduced-motion');

  /* ══════════ CONFIG PER-SITO — l'unica parte da adattare ══════════ */
  var SITE = {
    slug: 'techbat-terrain-a-la-cle',
    /* nessun numero ancora: i bottoni WhatsApp portano a #contact; il giorno che arriva si scrive qui ('225' + 10 cifre) */
    whatsapp: {
      number: '',
      message: 'Bonjour TECHBAT SUCCÈS, je vous écris depuis votre site.',
      ids: ['testataWhatsapp', 'heroWhatsapp', 'contactWhatsapp', 'barWhatsapp'],
    },
    /* azienda nuova: orari non dichiarati, nessuno stato aperto/chiuso */
    hours: {},
    hoursStatusId: 'orarioStato',
    hoursTableSelector: '[data-day]',
    todayClass: 'is-today',
    introId: 'intro',
    introDuration: 1800,
    revealSelector: '.reveal',
    inViewClass: 'in-view',
    breakpointMenu: 1100,
    /* l'HTML è in francese; l'inglese è il dizionario in sovrapposizione */
    EN: {
      "m.saute": "Skip to content",
      "m.top": "TECHBAT SUCCÈS SARL: back to the top of the page",
      "m.nav": "Sections",
      "m.langue": "Language",
      "m.menu": "Open the menu",
      "n.parcours": "The journey",
      "n.metiers": "What we do",
      "n.terrains": "Land",
      "n.confiance": "Trust",
      "n.questions": "Questions",
      "n.contact": "Contact",
      "b.wa": "WhatsApp",
      "b.ecrire": "Message us on WhatsApp",
      "b.parcours": "See the journey",
      "b.appeler": "Call",
      "b.parcoursCourt": "The journey",
      "a.avant": "Illustration: bare land in the morning — tall grass and red earth, two palm trees on the left, a mango tree on the right.",
      "a.apres": "Illustration: the same spot once the house is finished — a white and terracotta villa behind its boundary wall.",
      "a.e1": "Illustration, step 1: the bare land, tall grass and red earth.",
      "a.e2": "Illustration, step 2: the same land cleared, four orange-topped boundary markers joined by a line, a total station on its tripod.",
      "a.e3": "Illustration, step 3: a new laterite road and plots marked out with kerbs and orange markers.",
      "a.e4": "Illustration, step 4: a two-storey house under construction — columns, blocks and props, a cement mixer and sand.",
      "a.e5": "Illustration, step 5: the finished villa, white and terracotta, with its boundary wall, gate and lawn.",
      "a.famille": "Illustration: a family, seen from behind, walking along a red track towards a marked-out plot.",
      "a.topo": "Illustration: a surveyor in an orange vest, seen from behind, looking through a total station; orange-tipped stakes in front of him.",
      "a.drone": "Illustration from above: laterite roads through the greenery, marked-out plots, the first houses.",
      "a.finition": "Illustration: a living room being finished — tiles being laid, a roller and paint buckets, glass doors onto palm trees.",
      "a.residence": "Illustration: a street of white villas with tiled roofs at dusk, the street lights on.",
      "a.cles": "Illustration: one hand passes a set of keys to another, in front of a white villa.",
      "h.avant": "Today, a plot of land",
      "h.apres": "Tomorrow, your home",
      "h.t1": "From land",
      "h.t2": "to keys.",
      "h.bienvenue": "— welcome.",
      "h.phrase": "Looking for land in Greater Abidjan, or ready to build on your own? TECHBAT SUCCÈS SARL is with you at every step — the land, the survey, the subdivision, the building, the finishing — and we follow it through to the end.",
      "h.chaine": "Our five lines of work",
      "h.c1": "Land",
      "h.c2": "Surveying",
      "h.c3": "Subdivision",
      "h.c4": "Building and finishing",
      "h.c5": "Development",
      "h.note": "Illustrations: the same spot, before and after.",
      "p.occhio": "The journey",
      "p.titre1": "One plot of land,",
      "p.titre2": "five steps.",
      "p.intro": "It is the same patch of ground, seen from the same place: it is measured, marked out, subdivided, built on, and then it becomes a home. Each step is one of our trades. And running under all five, the same thread: we follow it through to the end.",
      "p.m1": "Land sales",
      "p.t1": "The land, chosen and checked",
      "p.x1": "It all starts with a plot: where it is, how big it is, what papers it has. We show it to you, and we go through the documents with you before you commit.",
      "p.m2": "Surveying",
      "p.t2": "Measured and marked out",
      "p.x2": "The surveyor measures the land, sets a marker at each corner and checks them against the plan. The boundaries are clear — for you and for your neighbours.",
      "p.m3": "Urban and rural subdivision",
      "p.t3": "Divided and laid out",
      "p.x3": "A large plot is divided into lots, with the roads that lead to them and the markers of each lot. In town and in the countryside alike.",
      "p.m4": "Building works",
      "p.t4": "The house rises",
      "p.x4": "Foundations, columns, walls, slabs: the structural work of your house, on land we already know.",
      "p.m5": "Finishing and property development",
      "p.t5": "Keys in hand",
      "p.x5": "Tiling, painting, joinery: the finishing work, right up to handing over the keys. And for those who would rather have a home already designed, property development.",
      "p.invite": "Keep scrolling",
      "p.etape": "Step",
      "p.rail": "The five steps",
      "p.r1": "The land",
      "p.r2": "Marking out",
      "p.r3": "Subdivision",
      "p.r4": "The build",
      "p.r5": "The keys",
      "p.fil": "The thread: we follow it through to the end",
      "p.gt": "From the plot to the key",
      "p.gd": "A line drawing: an irregular plot in the grass becomes a neat square with an orange marker at each corner, is divided into lots beside a road, rises into a house, and then the house becomes the head of a key, with an orange, white and green tag.",
      "p.modes": "How to view the journey",
      "p.b0": "As you scroll",
      "p.b1": "See all 5 steps",
      "p.note": "Illustrations: the same viewpoint at every step.",
      "mt.occhio": "What we do",
      "mt.titre1": "Five trades,",
      "mt.titre2": "one thread.",
      "mt.intro": "The five areas we work in, in our own words, from bare land to a lived-in home.",
      "mt.t1": "Land sales, followed through to the end",
      "mt.x1": "Plots in Greater Abidjan, presented with their papers. After the sale, we stay at your side until the paperwork is done.",
      "mt.p11": "Visiting the land",
      "mt.p12": "The documents, checked together",
      "mt.p13": "Following the paperwork through to the ACD",
      "mt.t2": "Surveying services",
      "mt.x2": "Measuring, marking out, setting out: knowing exactly where your land begins and ends, before you buy and before you build.",
      "mt.p21": "The land survey",
      "mt.p22": "Boundary marking",
      "mt.p23": "Setting out before the works",
      "mt.t3": "Urban and rural subdivision",
      "mt.x3": "Dividing a large plot into lots, laying out the roads that serve them, setting the markers of each lot. In town and in the countryside.",
      "mt.p31": "The subdivision plan",
      "mt.p32": "Laying out the roads",
      "mt.p33": "The markers of each lot",
      "mt.t4": "Building and finishing",
      "mt.x4": "Building, from the structural work to the finishing: the house rises, then it becomes a home.",
      "mt.p41": "Structural work: foundations, columns, walls, slabs",
      "mt.p42": "Second fix",
      "mt.p43": "Finishing: tiling, painting, joinery",
      "mt.t5": "Property development",
      "mt.x5": "Homes thought through from the land to the keys, for those who would rather buy a house than a plot.",
      "mt.p51": "Housing programmes",
      "mt.p52": "From the land to the handover of the keys",
      "t.occhio": "Land for sale",
      "t.titre1": "Three listings,",
      "t.titre2": "as an example.",
      "t.intro": "This is what our listings will look like. These three are examples: to find out which plots are available today, message us.",
      "t.exemple": "Example",
      "t.plan1": "Example plan: a 15 m by 20 m plot, a marker at each corner.",
      "t.plan2": "Example plan: an 18 m by 25 m plot, a marker at each corner.",
      "t.plan3": "Example plan: a 20 m by 30 m plot, a marker at each corner, by the road.",
      "t.f1": "Listing no. 1",
      "t.f2": "Listing no. 2",
      "t.f3": "Listing no. 3",
      "t.zone": "Area",
      "t.zonev": "Greater Abidjan",
      "t.prix": "Price",
      "t.prixv": "On request",
      "t.docs": "Documents",
      "t.docsv": "To be confirmed",
      "t.demander": "Ask on WhatsApp",
      "t.note": "The size, price and documents of each plot are confirmed case by case.",
      "c.occhio": "Buying with confidence",
      "c.titre1": "Papers first,",
      "c.titre2": "keys second.",
      "c.acdT": "The ACD, the paper that matters",
      "c.acd": "In Côte d'Ivoire, the Arrêté de Concession Définitive (ACD) is the final title deed for urban land. It is what makes you the owner. Before you buy, we look at where the land's papers stand; afterwards, we help you with the formalities.",
      "c.suiviT": "Followed through to the end",
      "c.suivi": "We do not disappear after the sale. The papers, the boundary marking and, if you wish, the building: we follow your file all the way.",
      "c.loinT": "Living abroad?",
      "c.loin": "You can buy and build without being there. Message us on WhatsApp, on Abidjan time (GMT): we explain every step and every document.",
      "c.listeT": "Before you buy, ask for:",
      "c.l1": "the land's papers (the ACD for urban land);",
      "c.l2": "the plan, with the area and the markers;",
      "c.l3": "the seller's identity, and proof that the land is in their name;",
      "c.l4": "a visit to the land, with the markers in place.",
      "q.occhio": "Questions",
      "q.titre1": "What people",
      "q.titre2": "often ask us.",
      "q.d1": "What is the ACD, and why does it matter?",
      "q.r1": "The ACD — Arrêté de Concession Définitive — is the final title deed for urban land in Côte d'Ivoire. It is issued by the ministry in charge of Construction and Urban Planning. It is what makes you the owner: before buying, you need to know where the land's papers stand.",
      "q.d2": "Which documents should I ask for before buying land?",
      "q.r2": "The land's papers (the ACD for urban land, or the documents of the procedure under way), the plan with the area and the markers, the seller's identity and proof that the land is really in their name. We go through them with you before you commit to anything.",
      "q.d3": "What does “followed through to the end” mean?",
      "q.r3": "We do not leave you after the sale: we follow the paperwork with you all the way. And if you wish, what comes next too: the boundary marking, the building, the finishing.",
      "q.d4": "Can I buy while living abroad?",
      "q.r4": "Yes. You can write to us from abroad, on WhatsApp or by email. The steps and the documents stay the same: we explain them to you one by one.",
      "q.d5": "What does a surveyor do before you build?",
      "q.r5": "The surveyor measures the land, sets a marker at each corner and checks that they match the plan. Building on properly marked land avoids setting-out mistakes and disputes with the neighbours.",
      "q.d6": "Can you build on my land?",
      "q.r6": "Building works and finishing are among our trades. Write to us with the location of your land and your project: we will talk it through together.",
      "k.titre1": "Let's talk about",
      "k.titre2": "your land.",
      "k.intro": "Land to buy, to mark out, to subdivide or to build on: write to us. From Abidjan or from abroad.",
      "k.wa": "WhatsApp",
      "k.completer": "to be added",
      "k.tel": "Phone",
      "k.mail": "Email",
      "k.siege": "Head office",
      "k.siegev": "Attinguié, Abidjan (Côte d'Ivoire)",
      "k.heure": "Dialling code +225 · Abidjan time (GMT)",
      "k.ftitre": "Your message",
      "k.nom": "Name",
      "k.numero": "Phone or WhatsApp",
      "k.numeroph": "+225 …",
      "k.objet": "Subject",
      "k.o1": "A plot of land",
      "k.o2": "A building project",
      "k.o3": "Surveying",
      "k.o4": "Something else",
      "k.message": "Message",
      "k.messageph": "Where the land is, what you would like to do…",
      "k.preparer": "Prepare the message",
      "k.demo": "This site is a demo: nothing is sent. Once the number is in place, this message will go out on WhatsApp:",
      "k.carte": "Map: Attinguié, Côte d'Ivoire",
      "k.zone": "This is the area of our head office: Attinguié, north of Abidjan.",
      "f.devise": "From land to keys.",
      "f.siege": "Head office: Attinguié, Abidjan (Côte d'Ivoire)",
      "f.metiers": "Land sales followed through to the end · Surveying services · Urban and rural subdivision · Building and finishing · Property development",
      "f.demo": "Demo site made by",
      "f.illus": "Illustrative images",
      "f.privacy": "Privacy",
      "f.haut": "Back to top"
    },
    LANGS: null,
    RTL: ['ar', 'he', 'fa', 'ur'],
    HOURS_I18N: null,
    BASE_LANG: 'fr',
  };
  /* normalizzazione: EN storico -> LANGS */
  if (!SITE.LANGS) SITE.LANGS = SITE.EN && Object.keys(SITE.EN).length ? { en: SITE.EN } : {};
  var LANG_CODES = Object.keys(SITE.LANGS);   // senza la lingua base, che è il DOM
  var BASE = SITE.BASE_LANG || 'it';
  /* ═════════════════════════════════════════════════════════════════ */

  /* ---------- WhatsApp wiring ---------- */
  if (SITE.whatsapp.number) {
    var waHref = 'https://wa.me/' + SITE.whatsapp.number + '?text=' +
      encodeURIComponent(SITE.whatsapp.message);
    SITE.whatsapp.ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.href = waHref; el.target = '_blank'; el.rel = 'noopener'; }
    });
  }

  /* ---------- GSAP: registrazione IMMEDIATA + reveal + watchdog ---------- */
  var hasGsap = typeof gsap !== 'undefined';
  var hasST = hasGsap && typeof ScrollTrigger !== 'undefined';
  if (hasST) gsap.registerPlugin(ScrollTrigger);

  function showAllReveals() {
    var els = document.querySelectorAll(SITE.revealSelector);
    els.forEach(function (el) { el.classList.add(SITE.inViewClass); });
    if (hasGsap) {
      if (hasST) {
        els.forEach(function (el) {
          ScrollTrigger.getAll().forEach(function (st) {
            if (st.trigger === el && !st.progress) st.kill();
          });
        });
      }
      gsap.set(els, { opacity: 1, y: 0, x: 0 });
    }
  }
  // FIX FOUC (18/7): il watchdog è SOLO un fallback se GSAP non c'è (o reduced-motion).
  // Rivelare in anticipo tutti i .reveal mentre gli scroll-trigger sono attivi causava il
  // flash (scompaiono/ricompaiono) sotto la piega. Con GSAP attivo, rivelano gli ScrollTrigger.
  setTimeout(function () { if (!hasGsap || reducedMotion) showAllReveals(); }, 1500);

  if (hasGsap && !reducedMotion) {
    // reveal generico: le animazioni-FIRMA del sito vanno oltre questo,
    // ma si registrano ANCHE LORO subito, mai dopo l'intro.
    // ⚠️ REGOLA ANTI-FLASH (18/7): un elemento .reveal deve avere UNA SOLA animazione che
    // ne porta l'opacità a 1. Se un elemento ha una FIRMA che ne anima l'opacità (stagger,
    // timeline, ecc.), ESCLUDILO da qui via SITE.revealSelector (es. '.reveal:not(.mondo)'),
    // altrimenti il reveal generico + la firma si sovrappongono e l'elemento FLASHA.
    // immediateRender:false → lo stato "from" (opacity:0) NON viene ri-applicato ad ogni
    // ScrollTrigger.refresh() (che scatta al window.load mentre scrolli) → niente flash su refresh.
    gsap.utils.toArray(SITE.revealSelector).forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, y: 28 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', immediateRender: false,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
  } else {
    // fallback senza GSAP: IntersectionObserver + classe
    if ('IntersectionObserver' in window && !reducedMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add(SITE.inViewClass); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll(SITE.revealSelector).forEach(function (el) { io.observe(el); });
    } else {
      showAllReveals();
    }
  }

  /* ---------- intro skippabile (NON gate-a nulla) ---------- */
  var intro = document.getElementById(SITE.introId);
  /* ⚠️ L'hook si legge AL MOMENTO DELLA CHIAMATA, mai catturato per valore
     qui. Il codice-firma vive sotto il marcatore di fine plumbing — cioè
     gira DOPO questa riga — quindi `window.bespokeHeroEntrance ||
     function(){}` congelava la funzione vuota e l'entrata dell'hero non
     partiva più: titolo a opacity 0 per sempre, hero vuota sul live.
     (20/7/2026, riprodotto a schermo su Benessere Futuro #159.) */
  function heroEntrance() {
    if (typeof window.bespokeHeroEntrance === 'function') window.bespokeHeroEntrance();
  }
  function hideIntro() {
    if (!intro) return;
    var el = intro; intro = null;
    el.classList.add('hide');
    setTimeout(function () { el.remove(); }, 700);
    heroEntrance();
  }
  // rimozione IMMEDIATA (niente fade): serve quando qualcosa deve stare sopra
  // l'intro subito, es. l'apertura del menu. Durante il fade l'intro resta
  // hit-testable e i link del drawer non sono cliccabili.
  function killIntroNow() {
    if (!intro) return;
    var el = intro; intro = null;
    el.remove();
    heroEntrance();
  }
  if (reducedMotion || !intro) {
    if (intro) { intro.remove(); intro = null; }
    /* ⚠️ setTimeout 0 NON è decorativo: senza intro questo ramo gira in modo
       SINCRONO, cioè PRIMA che il codice-firma — che sta sotto il marcatore
       di fine plumbing, dentro questa stessa IIFE — abbia assegnato
       `window.bespokeHeroEntrance`. Il risultato è un'entrata dell'hero MUTA:
       nessun errore, elementi visibili, animazione semplicemente mai partita.
       Rimandando di un tick la IIFE è conclusa e l'hook esiste.
       (14/8/2026, A.S.FA. Sicilia: misurato h1 a opacity 1 già al load.)
       Cugino del bug `hero-hook-congelato` del 20/7: lì l'hook era catturato
       troppo presto, qui è CHIAMATO troppo presto. */
    setTimeout(heroEntrance, 0);
  } else {
    setTimeout(hideIntro, SITE.introDuration);
    setTimeout(hideIntro, 6000); // safety net: l'intro non può incastrarsi
    intro.addEventListener('click', hideIntro);
  }

  /* ---------- burger menu (inert + focus + Escape + resize) ---------- */
  var burger = document.getElementById('burger');
  /* 26/7/2026 (Il Papiro #168) — IL PANNELLO SI RISOLVE DA `aria-controls`.
     Il canone apriva sempre `#mainNav`, dando per scontato che la nav
     desktop FOSSE anche il drawer. Molti siti invece hanno un drawer
     separato (`#mobile-menu`) con `hidden`, mentre `#mainNav` su mobile è
     `display:none`: il burger aggiungeva `nav-open` a un elemento nascosto
     e il menu non si apriva. È la stessa decisione già presa il 20/7 per
     qa-motion — «è lì che il markup accessibile dice qual è il pannello» —
     che però non era mai rientrata qui. */
  var nav = (function () {
    var byAria = burger && burger.getAttribute('aria-controls');
    return (byAria && document.getElementById(byAria)) || document.getElementById('mainNav');
  })();
  if (burger && nav) {
    var navUsaHidden = nav.hasAttribute('hidden');
    var lastFocus = null;
    var closeNav = function () {
      nav.classList.remove('nav-open');
      if (navUsaHidden) nav.hidden = true;
      burger.setAttribute('aria-expanded', 'false');
      if (lastFocus) { lastFocus.focus(); lastFocus = null; }
    };
    var openNav = function () {
      // L'intro ha z-index alto ed è figlia del body: se è ancora a schermo
      // copre il drawer (che vive nello stacking context dell'header) e i link
      // risultano non cliccabili. Aprire il menu chiude l'intro.
      // (bug trovato da qa-motion su Linea Uomo, 19/7/2026 → PLUMBING_V 2)
      if (typeof killIntroNow === 'function') killIntroNow();
      lastFocus = document.activeElement;
      if (navUsaHidden) nav.hidden = false;
      nav.classList.add('nav-open');
      burger.setAttribute('aria-expanded', 'true');
      var first = nav.querySelector('a, button');
      if (first) first.focus();
    };
    burger.addEventListener('click', function () {
      nav.classList.contains('nav-open') ? closeNav() : openNav();
    });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('nav-open')) closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > SITE.breakpointMenu) closeNav();
    });
  }

  /* ---------- lightbox accessibile ---------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxClose = document.getElementById('lightboxClose');
  if (lightbox && lightboxImg) {
    var opener = null;
    var openLb = function (src, alt) {
      lightboxImg.src = src; lightboxImg.alt = alt || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      if (lightboxClose) lightboxClose.focus();
    };
    var closeLb = function () {
      lightbox.hidden = true; lightboxImg.src = '';
      document.body.style.overflow = '';
      if (opener) { opener.focus(); opener = null; }
    };
    document.querySelectorAll('[data-full]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        opener = btn;
        var img = btn.querySelector('img');
        openLb(btn.getAttribute('data-full'), img ? img.alt : '');
      });
    });
    if (lightboxClose) lightboxClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lightbox.hidden) closeLb();
    });
  }

  /* ---------- orari dinamici Europe/Rome (finestre multiple + scavalco) ---------- */
  function romeNow() {
    try {
      var f = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Rome', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
      });
      var p = f.formatToParts(new Date());
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var get = function (t) { return p.find(function (x) { return x.type === t; }).value; };
      return { day: map[get('weekday')], mins: parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() };
    }
  }
  var toMin = function (hm) {
    var a = hm.split(':');
    return parseInt(a[0], 10) * 60 + parseInt(a[1], 10);
  };
  var fmt = function (m) {
    m = m % 1440;
    return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2);
  };
  var DAYS_IT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  var DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var HOURS_BASE = {
    it: { open: 'Aperto ora', closesAt: 'chiude alle ', opensToday: 'Chiuso · apre oggi alle ',
          opensOn: 'Chiuso · apre {day} alle ', closed: 'Chiuso', days: DAYS_IT },
    en: { open: 'Open now', closesAt: 'closes at ', opensToday: 'Closed · opens today at ',
          opensOn: 'Closed · opens {day} at ', closed: 'Closed', days: DAYS_EN },
  };
  /* risolve le etichette orari per la lingua richiesta, con fallback en -> it */
  function strings(lang) {
    var custom = (SITE.HOURS_I18N && SITE.HOURS_I18N[lang]) || null;
    var base = HOURS_BASE[lang] || HOURS_BASE.en;
    if (!custom) return base;
    var outp = {};
    Object.keys(HOURS_BASE.it).forEach(function (k) {
      outp[k] = custom[k] !== undefined ? custom[k] : base[k];
    });
    return outp;
  }

  function hoursState() {
    var now = romeNow();
    // finestra del giorno corrente
    var wins = SITE.hours[now.day] || [];
    for (var i = 0; i < wins.length; i++) {
      var s = toMin(wins[i][0]), e = toMin(wins[i][1]);
      if (now.mins >= s && now.mins < Math.min(e, 1440)) {
        return { open: true, day: now.day, closesAt: fmt(e) };
      }
    }
    // coda dopo mezzanotte della sera PRIMA
    var prev = (now.day + 6) % 7;
    var pw = SITE.hours[prev] || [];
    for (var j = 0; j < pw.length; j++) {
      var pe = toMin(pw[j][1]);
      if (pe > 1440 && now.mins < pe - 1440) {
        return { open: true, day: prev, closesAt: fmt(pe) };
      }
    }
    // chiuso: prossima apertura (oggi o nei prossimi 7 giorni)
    for (var k = 0; k < wins.length; k++) {
      if (now.mins < toMin(wins[k][0])) {
        return { open: false, day: now.day, opensToday: fmt(toMin(wins[k][0])) };
      }
    }
    for (var d = 1; d <= 7; d++) {
      var nd = (now.day + d) % 7;
      var nw = SITE.hours[nd] || [];
      if (nw.length) return { open: false, day: now.day, opensDay: nd, opensAt: fmt(toMin(nw[0][0])) };
    }
    return { open: false, day: now.day };
  }

  function renderHours() {
    var el = document.getElementById(SITE.hoursStatusId);
    var st = hoursState();
    document.querySelectorAll(SITE.hoursTableSelector).forEach(function (row) {
      row.classList.toggle(SITE.todayClass,
        parseInt(row.getAttribute('data-day'), 10) === st.day);
    });
    if (!el) return;
    /* V4: le etichette si risolvono per lingua corrente, non con un booleano
       en/it. Fallback a catena lingua -> en -> it, così un sito con AR o FR
       che non traduce lo stato orari resta comunque leggibile. */
    var L = strings(root.lang);
    var txt;
    if (st.open) {
      txt = L.open + ' · ' + L.closesAt + st.closesAt;
    } else if (st.opensToday) {
      txt = L.opensToday + st.opensToday;
    } else if (st.opensAt !== undefined) {
      txt = L.opensOn.replace('{day}', L.days[st.opensDay]) + st.opensAt;
    } else {
      txt = L.closed;
    }
    el.textContent = txt;
  }
  renderHours();
  setInterval(renderHours, 60000);

  /* ---------- i18n overlay (EN sopra l'IT del DOM) ---------- */
  var originals = {}; // attr -> key -> testo IT
  var I18N_ATTRS = [
    ['data-i18n', null],
    ['data-i18n-aria', 'aria-label'],
    ['data-i18n-alt', 'alt'],
    ['data-i18n-placeholder', 'placeholder'],
    ['data-i18n-title', 'title'],
  ];
  function setLang(lang) {
    /* V4: qualunque lingua dichiarata in SITE.LANGS, non più solo 'en'.
       La lingua base (BASE, 'it' di default) resta quella del DOM: nessun
       dizionario, nessuna sostituzione. Una lingua sconosciuta ricade sulla
       base invece di rompere la pagina. */
    root.lang = (lang === BASE || LANG_CODES.indexOf(lang) !== -1) ? lang : BASE;
    root.dir = SITE.RTL.indexOf(root.lang) !== -1 ? 'rtl' : 'ltr';
    var dict = SITE.LANGS[root.lang] || null;
    I18N_ATTRS.forEach(function (pair) {
      var dattr = pair[0], target = pair[1];
      if (!originals[dattr]) originals[dattr] = {};
      document.querySelectorAll('[' + dattr + ']').forEach(function (el) {
        var key = el.getAttribute(dattr);
        var store = originals[dattr];
        /* innerHTML, NON textContent: gli elementi tradotti contengono
           quasi sempre markup (<strong>, <br>) e con textContent il primo
           passaggio a EN lo appiattisce — tornando in italiano il grassetto
           non torna più. I valori del dizionario sono statici e scritti da
           noi. (20/7/2026: la flotta era già così, il boilerplate no.) */
        if (!(key in store)) store[key] = target ? el.getAttribute(target) : el.innerHTML;
        var val = dict && dict[key] !== undefined ? dict[key] : store[key];
        if (target) el.setAttribute(target, val); else el.innerHTML = val;
      });
    });
    renderHours();
    /* stato visivo della coppia di bottoni lingua, se il sito la usa */
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      var on = b.getAttribute('data-lang') === root.lang;
      b.classList.toggle('is-on', on);
      if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { localStorage.setItem(SITE.slug + '-lang', lang); } catch (e) {}
  }
  /* 26/7/2026 (Il Papiro #168) — SI CABLANO ENTRAMBE LE FORME DI SELETTORE.
     Il canone conosceva solo il toggle singolo `#langToggle`, ma nella
     flotta esiste da tempo anche la COPPIA di bottoni `[data-lang]`
     (Warsa, Mido…): `i18n-roundtrip` era già stato insegnato a riconoscerle
     il 20/7, il plumbing no. Chi copiava il boilerplate e usava la coppia
     si ritrovava il cambio lingua MORTO, e nessun lint statico se ne
     accorgeva (lo becca solo qa-motion, a runtime). */
  var langToggle = document.getElementById('langToggle');
  if (langToggle) {
    /* V4: il toggle singolo CICLA sull'anello ['it', ...LANG_CODES].
       Con due lingue il comportamento è identico a prima (it <-> en). */
    var RING = [BASE].concat(LANG_CODES);
    langToggle.addEventListener('click', function () {
      var i = RING.indexOf(root.lang);
      setLang(RING[(i + 1) % RING.length]);
    });
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });
  try {
    var saved = localStorage.getItem(SITE.slug + '-lang');
    if (saved && saved !== BASE && LANG_CODES.indexOf(saved) !== -1) setLang(saved);
  } catch (e) {}

  /* ---------- action-bar mobile (opzionale: #actionBar) ---------- */
  var actionBar = document.getElementById('actionBar');
  if (actionBar) {
    var onScroll = function () {
      actionBar.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ══════════ FINE PLUMBING — da qui in giù SOLO il codice-firma
     del sito (animazioni e interazioni uniche del cliente), che si
     registra comunque SUBITO, mai dentro setTimeout/intro. ══════════ */

  /* ══════════ TECHBAT SUCCÈS SARL — «Du terrain à la clé» (Abidjan) ══════════
     Il motore della firma «Le même terrain»: due modi coi bottoni.
       · «Au fil du défilement» (data-modo="defile"): la scena è fissata dal CSS (sticky) e ScrollTrigger porta p da 0 a 4
         mentre si scorre la pista (scrub morbido, aggancio dolce a ogni tappa); il binario porta alla tappa scelta.
       · «Voir les 5 étapes» (data-modo="grille"): le cinque fasi in fila — l'HTML, senza JS e in reduced-motion.
     L'attesa (classe firma-attesa dell'head) è già la scena fissata a p = 0: il codice parte senza cambiare un pixel.
     Senza ScrollTrigger, in reduced-motion o se il codice arriva tardi (dopo la guardia dell'head): le cinque fasi in fila. */
  var DATI = {"marge":0.14,"duree":0.52,"bandes":[{"l":9,"d":0.3},{"l":14,"d":0.05},{"l":7,"d":0.42},{"l":12,"d":0.17},{"l":10,"d":0},{"l":16,"d":0.25},{"l":8,"d":0.48},{"l":13,"d":0.11},{"l":11,"d":0.36}],"formes":[[[20,96],[28,46],[62,34],[98,50],[92,100]],[[24,96],[24,40],[60,40],[96,40],[96,96]],[[24,96],[24,40],[60,40],[96,40],[96,96]],[[26,96],[26,58],[60,26],[94,58],[94,96]],[[26,96],[26,58],[60,26],[94,58],[94,96]]],"texte":{"opaque":0.3,"vide":0.45,"glisse":14},"pas":{"large":82,"etroit":72}};
  /* ══════════ la FIRMA «Le même terrain» — una sola fonte: la usano _tta_firma.mjs (l'SVG del pittogramma allo stato finale
     e il CSS dell'attesa), main.js (via fai_main.cjs) e la prova (firma-prova.mjs).
     p va da 0 (il terreno nudo, seq-0) a 4 (la villa, seq-4). Fra una fase e l'altra la fase dopo sale dalla terra a BANDE
     tessute del pagne baoulé (larghezze irregolari, ognuna col suo ritardo), col fronte segnato da un filo arancio-bianco-
     verde; il testo della tappa cambia, il binario avanza, e il pittogramma a tratto Korhogo passa da parcella a bornée,
     lotie, casa, casa-chiave. p = 4 dà gli stessi attributi dell'HTML; p = 0 gli stessi pixel dell'attesa (il CSS). ══════════ */
  var PARCOURS = (function () {
    var c01 = function (t) { return t < 0 ? 0 : t > 1 ? 1 : t; };
    var r1 = function (n) { return Math.round(n * 10) / 10; };
    var r2 = function (n) { return Math.round(n * 100) / 100; };
    var r3 = function (n) { return Math.round(n * 1000) / 1000; };
    /* la fine di una fase arriva a 1 esatto (#256) */
    var fase = function (t, a, d) { return t >= a + d - 1e-9 ? 1 : c01((t - a) / d); };
    var dolce = function (u) { return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
    /* il passaggio i (1…4): da 0 a 1 mentre p va da i-1+marge a i-marge */
    function passo(p, i, D) { return fase(p, i - 1 + D.marge, 1 - 2 * D.marge); }
    /* le altezze delle bande (0 = ancora sotto terra, 1 = salita tutta) per un passaggio a v */
    function hauteurs(v, D) { return D.bandes.map(function (b) { return dolce(fase(v, b.d, D.duree)); }); }
    /* il pettine: un solo poligono a gradini, una banda per gradino, dal suolo in su */
    function peigne(h, D) {
      var x = 0, pts = ['0% 100%'];
      for (var i = 0; i < D.bandes.length; i++) {
        var y = r2(100 - 100 * h[i]) + '%';
        pts.push(r2(x) + '% ' + y);
        x += D.bandes[i].l;
        pts.push(r2(x) + '% ' + y);
      }
      pts.push('100% 100%');
      return 'polygon(' + pts.join(', ') + ')';
    }
    function chemin(pts) {
      return 'M' + pts.map(function (q) { return r1(q[0]) + ' ' + r1(q[1]); }).join('L') + 'Z';
    }
    /* il pittogramma a p: la forma (5 punti interpolati) e gli accessori */
    function glyphe(p, D) {
      var a = [1, 2, 3, 4].map(function (i) { return dolce(passo(p, i, D)); });
      var s = Math.min(3, Math.floor(p)), w = dolce(passo(p, s + 1, D));
      var A = D.formes[s], B = D.formes[s + 1];
      var pts = A.map(function (q, k) { return [q[0] + (B[k][0] - q[0]) * w, q[1] + (B[k][1] - q[1]) * w]; });
      return {
        forme: chemin(pts),
        herbe: r3(1 - a[0]),
        bornes: [0, 1, 3, 4].map(function (k) { return [r1(pts[k][0] - 4.5), r1(pts[k][1] - 4.5)]; }),
        bornesO: r3(a[0] * (1 - a[2])),
        lotsOff: r3(1 - a[1]),
        lotsO: r3(1 - a[2]),
        route: r3(a[1] * (1 - a[3])),
        chantier: r3(a[2] * (1 - a[3])),
        toit: r3(a[3]),
        trou: r3(a[3]),
        tigeOff: r3(1 - a[3]),
        etiquette: r3(dolce(fase(passo(p, 4, D), 0.55, 0.45)))
      };
    }
    /* tutto lo stato della scena a p (puro: niente DOM) */
    function etat(p, D) {
      p = Math.max(0, Math.min(4, p));
      var u = [1, 1, 2, 3, 4].map(function (i, k) { return k === 0 ? 1 : passo(p, i, D); });
      var dessus = 0;
      for (var i = 1; i < 5; i++) if (u[i] >= 1) dessus = i;
      var vues = u.map(function (ui, k) {
        if (k === 0) return { vis: dessus === 0, clip: null };
        if (ui <= 0) return { vis: false, clip: peigne(hauteurs(0, D), D) };
        if (ui >= 1) return { vis: k === dessus, clip: null };
        return { vis: k > dessus, clip: peigne(hauteurs(ui, D), D) };
      });
      /* il filo tricolore: il fronte del passaggio in corso (il primo con 0 < u < 1) */
      var enCours = 0;
      for (var j = 1; j < 5; j++) if (u[j] > 0 && u[j] < 1) { enCours = j; break; }
      var brins = enCours ? hauteurs(u[enCours], D) : null;
      var T = D.texte;
      var textes = [0, 1, 2, 3, 4].map(function (k) {
        var d = Math.abs(p - k);
        return { o: r3(c01((T.vide - d) / (T.vide - T.opaque))), y: r1(-(p - k) * T.glisse * 2) };
      });
      var actif = Math.max(0, Math.min(4, Math.round(p)));
      return { p: p, vues: vues, brins: brins, textes: textes, actif: actif, avance: r3(p / 4), glyphe: glyphe(p, D) };
    }
    return { etat: etat, glyphe: glyphe, peigne: peigne, hauteurs: hauteurs, passo: passo, fase: fase, dolce: dolce, c01: c01 };
  })();

  /* sul DOM: una sezione #parcours e i dati D. disegna(p) scrive lo stato; pulisci() rimette l'HTML (modo «5 étapes»). */
  function creaParcours(sez, D) {
    var q = function (s) { return [].slice.call(sez.querySelectorAll(s)); };
    var uno = function (s) { return sez.querySelector(s); };
    var vues = q('.etape__vue'), textes = q('.etape__texte'), brins = q('.scene__fil .brin'), rail = q('.rail__etape');
    var compteur = uno('.compteur__n'), fil = uno('.scene__fil');
    var G = { forme: uno('.pg-forme'), herbe: uno('.pg-herbe'), bornes: q('.pg-borne'), lots: q('.pg-lot'), lotsG: uno('.pg-lots'),
      route: uno('.pg-route'), chantier: uno('.pg-chantier'), toit: uno('.pg-toit'), trou: uno('.pg-trou'), tige: uno('.pg-tige'),
      etiquette: uno('.pg-etiquette') };
    var H = 0;
    function mesure() { H = fil ? fil.getBoundingClientRect().height : 0; return H; }
    function glypheDOM(g) {
      G.forme.setAttribute('d', g.forme);
      G.herbe.setAttribute('opacity', g.herbe);
      G.bornes.forEach(function (b, k) { b.setAttribute('x', g.bornes[k][0]); b.setAttribute('y', g.bornes[k][1]); b.setAttribute('opacity', g.bornesO); });
      G.lots.forEach(function (l) { l.setAttribute('stroke-dashoffset', g.lotsOff); });
      G.lotsG.setAttribute('opacity', g.lotsO);
      G.route.setAttribute('opacity', g.route);
      G.chantier.setAttribute('opacity', g.chantier);
      G.toit.setAttribute('opacity', g.toit);
      G.trou.setAttribute('opacity', g.trou);
      G.tige.setAttribute('stroke-dashoffset', g.tigeOff);
      G.etiquette.setAttribute('opacity', g.etiquette);
    }
    var ultimoActif = -1;
    function disegna(p) {
      var E = PARCOURS.etat(p, D);
      E.vues.forEach(function (v, k) {
        var st = vues[k].style;
        st.visibility = v.vis ? 'visible' : 'hidden';
        st.clipPath = v.clip || 'none';
      });
      if (!H) mesure();
      brins.forEach(function (b, k) {
        var h = E.brins ? E.brins[k] : 0, vivo = h > 0.002 && h < 0.998;
        b.style.opacity = vivo ? '1' : '0';
        b.style.transform = 'translate3d(0,' + Math.round(H * (1 - h) - 5) + 'px,0)';
      });
      E.textes.forEach(function (t, k) {
        var st = textes[k].style;
        st.opacity = String(t.o);
        st.visibility = t.o > 0 ? 'visible' : 'hidden';
        st.transform = t.o > 0 && t.o < 1 ? 'translate3d(0,' + t.y + 'px,0)' : 'none';
      });
      if (E.actif !== ultimoActif) {
        rail.forEach(function (r, k) {
          r.classList.toggle('is-active', k === E.actif);
          r.classList.toggle('is-passee', k < E.actif);
          var b = r.querySelector('button');
          if (b) { if (k === E.actif) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }
        });
        if (compteur) compteur.textContent = '0' + (E.actif + 1);
        ultimoActif = E.actif;
      }
      sez.style.setProperty('--avance', E.avance);
      glypheDOM(E.glyphe);
      return E;
    }
    function pulisci() {
      vues.forEach(function (v) { v.style.visibility = ''; v.style.clipPath = ''; });
      brins.forEach(function (b) { b.style.opacity = ''; b.style.transform = ''; });
      textes.forEach(function (t) { t.style.opacity = ''; t.style.visibility = ''; t.style.transform = ''; });
      rail.forEach(function (r) { r.classList.remove('is-active', 'is-passee'); var b = r.querySelector('button'); if (b) b.removeAttribute('aria-current'); });
      if (compteur) compteur.textContent = '01';
      sez.style.removeProperty('--avance');
      ultimoActif = -1;
      glypheDOM(PARCOURS.glyphe(4, D));
    }
    var completo = vues.length === 5 && textes.length === 5 && brins.length === D.bandes.length && rail.length === 5 && !!compteur && !!fil &&
      Object.keys(G).every(function (k) { return Array.isArray(G[k]) ? G[k].length > 0 : !!G[k]; }) && G.bornes.length === 4;
    return { disegna: disegna, pulisci: pulisci, mesure: mesure, completo: completo };
  }

  /* il telefono, il giorno che arriva: '+225 XX XX XX XX XX' scritto a coppie; i bottoni «Appeler» diventano tel: */
  var TELEPHONE = '';
  if (TELEPHONE) {
    document.querySelectorAll('[data-appel]').forEach(function (a) { a.href = 'tel:' + TELEPHONE.replace(/[^+\d]/g, ''); });
  }

  var MOTS = {
    fr: { etape: 'Étape {n} sur 5 : ', defile: 'Le parcours au fil du défilement : faites défiler pour avancer d\'une étape à l\'autre.', grille: 'Les cinq étapes du parcours, en grille.',
      salut: 'Bonjour TECHBAT SUCCÈS,', nom: 'Nom', numero: 'Téléphone / WhatsApp', objet: 'Objet', sep: ' : ' },
    en: { etape: 'Step {n} of 5: ', defile: 'The journey as you scroll: keep scrolling to move from one step to the next.', grille: 'The five steps of the journey, side by side.',
      salut: 'Hello TECHBAT SUCCÈS,', nom: 'Name', numero: 'Phone / WhatsApp', objet: 'Subject', sep: ': ' }
  };
  function langueP() { return root.lang === 'en' ? 'en' : 'fr'; }

  var sezP = document.getElementById('parcours');
  var pisteP = sezP ? sezP.querySelector('.parcours__piste') : null;
  var scenaP = sezP ? sezP.querySelector('.parcours__scene') : null;
  var FP = sezP ? creaParcours(sezP, DATI) : null;
  var BOTTONI_P = [].slice.call(document.querySelectorAll('.parcours__modes button[data-voir]'));
  var RAIL_P = [].slice.call(document.querySelectorAll('.rail__bouton[data-aller]'));
  var annuncioP = document.getElementById('parcoursAnnonce');
  var modoP = 'grille', tweenP = null, etatP = { p: 0 }, ultimoP = -1, cambiP = 0;

  function annunciaP(i) {
    if (!annuncioP || i === ultimoP) return;
    ultimoP = i;
    var t = sezP.querySelectorAll('.etape__titre')[i];
    annuncioP.textContent = MOTS[langueP()].etape.replace('{n}', i + 1) + (t ? t.textContent : '');
  }
  /* dove comincia e finisce la scena fissata, in pixel di scorrimento: la testata è alta --testata, la scena sta sotto */
  function geometriaP() {
    var testata = (document.getElementById('testata') || { offsetHeight: 0 }).offsetHeight;
    var top = pisteP.getBoundingClientRect().top + window.scrollY;
    var alta = scenaP.getBoundingClientRect().height;
    return { inizio: Math.round(top - testata), fine: Math.round(top + pisteP.offsetHeight - testata - alta) };
  }
  function disegnaP(p) {
    /* in reduced-motion, se si sceglie lo scorrimento, le fasi cambiano a scatti (niente bande che salgono) */
    var E = FP.disegna(reducedMotion ? Math.round(p) : p);
    annunciaP(E.actif);
  }
  function uccidiP() {
    if (tweenP) { if (tweenP.scrollTrigger) tweenP.scrollTrigger.kill(); tweenP.kill(); }
    tweenP = null;
  }
  function creaP() {
    etatP.p = 0;
    tweenP = gsap.to(etatP, {
      p: 4, ease: 'none',
      scrollTrigger: {
        trigger: pisteP,
        start: function () { return geometriaP().inizio; },
        end: function () { return geometriaP().fine; },
        scrub: reducedMotion ? true : 0.6,
        invalidateOnRefresh: true,
        onRefresh: function () { FP.mesure(); disegnaP(etatP.p); },
        /* l'aggancio dolce a ogni tappa, senza inerzia: uno scorrimento veloce non deve saltare fino alla villa */
        snap: reducedMotion ? false : { snapTo: 0.25, duration: { min: 0.25, max: 0.7 }, delay: 0.15, ease: 'power1.inOut', directional: false, inertia: false }
      },
      onUpdate: function () { disegnaP(etatP.p); }
    });
  }
  function segnaP(m) {
    BOTTONI_P.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-voir') === m)); });
  }
  /* cambia modo; iniziale = all'avvio (niente scorrimento, niente annuncio) */
  function modoParcours(m, iniziale) {
    cambiP++;
    modoP = m;
    uccidiP();
    sezP.setAttribute('data-modo', m);
    root.classList.remove('firma-attesa');
    segnaP(m);
    ultimoP = -1;
    if (m === 'defile') {
      FP.mesure();
      disegnaP(0);
      creaP();
    } else {
      FP.pulisci();
    }
    if (hasST) ScrollTrigger.refresh();
    if (m === 'defile') { FP.mesure(); disegnaP(etatP.p); }
    if (iniziale) { ultimoP = -1; if (annuncioP) annuncioP.textContent = ''; return; }
    if (annuncioP) annuncioP.textContent = MOTS[langueP()][m];
    /* si resta all'inizio del parcours */
    var testata = (document.getElementById('testata') || { offsetHeight: 0 }).offsetHeight;
    var y = m === 'defile' && tweenP && tweenP.scrollTrigger ? tweenP.scrollTrigger.start : sezP.querySelector('.parcours__piste').getBoundingClientRect().top + window.scrollY - testata - 16;
    window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
    if (m === 'grille' && hasGsap && !reducedMotion) {
      gsap.fromTo(sezP.querySelectorAll('.etape'), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power2.out', clearProps: 'opacity,transform' });
    }
  }
  /* il binario: porta alla tappa i (solo nella scena fissata) */
  function vaiP(i) {
    if (modoP !== 'defile' || !tweenP || !tweenP.scrollTrigger) return;
    var st = tweenP.scrollTrigger;
    window.scrollTo({ top: Math.round(st.start + (st.end - st.start) * i / 4), behavior: reducedMotion ? 'instant' : 'smooth' });
  }

  if (sezP && pisteP && scenaP && FP && FP.completo && BOTTONI_P.length === 2) {
    try { clearTimeout(window.__attesaParcours); } catch (e) {}
    var inAttesaP = root.classList.contains('firma-attesa');
    var scenaOkP = inAttesaP && hasST && !reducedMotion;
    window.__parcours = {
      stato: function () {
        var st = tweenP && tweenP.scrollTrigger;
        return { modo: modoP, p: etatP.p, st: !!st, inizio: st ? st.start : null, fine: st ? st.end : null, cambi: cambiP };
      },
      avvio: { attesa: inAttesaP, scrollTrigger: hasST, ridotto: reducedMotion },
      dati: DATI, vai: vaiP,
      /* per le prove: disegna la scena a p senza scorrere (lo scorrimento successivo la riporta dov'è) */
      disegna: function (p) { if (modoP === 'defile') disegnaP(p); }
    };
    modoParcours(scenaOkP ? 'defile' : 'grille', true);
    /* aperta su un'ancora sotto il parcours: se la pista si è accorciata, il browser era già sceso troppo */
    if (!scenaOkP && inAttesaP && location.hash.length > 1) {
      var bersaglioP = document.getElementById(location.hash.slice(1));
      if (bersaglioP) bersaglioP.scrollIntoView();
    }
    BOTTONI_P.forEach(function (b) {
      b.addEventListener('click', function () {
        var m = b.getAttribute('data-voir');
        if (m === modoP) return;
        if (m === 'defile' && !hasST) return;
        modoParcours(m, false);
      });
    });
    RAIL_P.forEach(function (b) { b.addEventListener('click', function () { vaiP(+b.getAttribute('data-aller')); }); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (hasST && modoP === 'defile') ScrollTrigger.refresh(); });
  } else if (sezP) {
    root.classList.remove('firma-attesa');
  }

  /* l'apertura: la cucitura parte dal bordo destro e scopre la villa, poi arriva «à la clé.» */
  window.bespokeHeroEntrance = function () {
    var dip = document.querySelector('.diptyque');
    if (!root.classList.contains('eroe-entree')) return;
    if (!dip || !hasGsap || reducedMotion) { root.classList.remove('eroe-entree'); return; }
    var b = dip.querySelector('.titre-eroe__b');
    var meta = window.matchMedia('(max-width: 760px)').matches ? '44%' : '50%';
    gsap.set(dip, { '--couture': '100%' });
    gsap.set(b, { opacity: 0, y: 18 });
    root.classList.remove('eroe-entree');
    gsap.timeline({ delay: 0.3, onComplete: function () { dip.style.removeProperty('--couture'); } })
      .to(dip, { '--couture': meta, duration: 1.6, ease: 'power3.inOut' })
      .to(b, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', clearProps: 'opacity,transform' }, '-=0.6');
  };

  /* la testata segna la sezione in cui ti trovi */
  var vociT = [].slice.call(document.querySelectorAll('#mainNav a'));
  var bersagliT = vociT.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function aggiornaVoci() {
    var y = (document.getElementById('testata') || { offsetHeight: 64 }).offsetHeight + 40, ora = -1;
    for (var i = 0; i < bersagliT.length; i++) { if (bersagliT[i] && bersagliT[i].getBoundingClientRect().top <= y) ora = i; }
    vociT.forEach(function (a, k) { if (k === ora) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  var tickT = 0;
  window.addEventListener('scroll', function () {
    if (tickT) return;
    tickT = requestAnimationFrame(function () { tickT = 0; aggiornaVoci(); });
  }, { passive: true });
  aggiornaVoci();

  /* il modulo: niente invio (è una demo), compone il messaggio e lo mostra; col numero vero lo apre su WhatsApp */
  var moduloK = document.getElementById('formulaire');
  if (moduloK) {
    moduloK.addEventListener('submit', function (e) {
      e.preventDefault();
      var M = MOTS[langueP()];
      var campo = function (n) { var el = moduloK.elements[n]; return el && el.value ? el.value.trim() : ''; };
      var sel = moduloK.elements.objet;
      var oggetto = sel && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex].textContent.trim() : '';
      var testo = M.salut + '\n' + M.nom + M.sep + (campo('nom') || '—') + '\n' + M.numero + M.sep + (campo('numero') || '—') + '\n' + M.objet + M.sep + oggetto + (campo('message') ? '\n\n' + campo('message') : '');
      var ritorno = document.getElementById('formulaireRetour'), pre = document.getElementById('formulaireTexte');
      if (pre) pre.textContent = testo;
      if (ritorno) { ritorno.hidden = false; ritorno.setAttribute('tabindex', '-1'); ritorno.focus({ preventScroll: false }); }
      if (SITE.whatsapp.number) window.open('https://wa.me/' + SITE.whatsapp.number + '?text=' + encodeURIComponent(testo), '_blank', 'noopener');
    });
  }
})();
