/* ============================================================
   HALIM HALLIL — Portfolio v2
   Arrière-plan dynamique (canvas) · FR/EN · thème · rail · filtres
   ============================================================ */
(function () {
  'use strict';

  const I18N = {
    fr: {
      'meta.desc': "Étudiant en 2e session du DEC en programmation informatique au Collège La Cité, Ottawa. 13 ans de génie électrique en transition vers le développement logiciel.",
      'a11y.skip': 'Aller au contenu',

      'profile.badge': 'Ouvert aux stages',
      'profile.hi': 'Bonjour, je suis',
      'profile.role': 'Étudiant en programmation',
      'profile.cta1': 'Me contacter',
      'profile.cta2': 'Télécharger CV',
      'profile.lang': 'FR · EN',

      'nav.home': 'Accueil',
      'nav.about': 'À propos',
      'nav.exp': 'Parcours',
      'nav.proj': 'Projets',
      'nav.skills': 'Compétences',
      'nav.edu': 'Formation',
      'nav.contact': 'Contact',

      'pill.home': 'Accueil',
      'hero.l1': 'Je suis Halim,',
      'hero.l2': 'étudiant en programmation',
      'hero.l3': 'à Ottawa',
      'hero.lede': "2e session du DEC en programmation informatique au Collège La Cité. J'arrive du génie électrique — 13 ans sur les réseaux haute tension — et je transpose cette rigueur dans le code.",
      'hero.cta1': 'Me contacter',
      'hero.cta2': 'Voir mes projets',

      'strip.1': 'poste source',
      'strip.2': 'incidents aviaires',
      'strip.3': 'transformateurs testés',
      'strip.4': 'POO',
      'strip.5': 'modélisation',

      'pill.about': 'À propos',
      'about.h1': 'À propos',
      'about.h2': 'de moi',
      'about.lead': "Je suis en 2e session du DEC en programmation informatique au Collège La Cité, à Ottawa. J'y apprends les fondations du métier — Java, développement web, bases de données — après 13 ans passés à exploiter des réseaux électriques haute tension.",
      'about.body': "Cette expérience m'a donné une méthode : diagnostiquer avant de corriger, documenter ce qu'on fait, et ne jamais livrer quelque chose qu'on ne comprend pas. Je l'applique maintenant à l'apprentissage du code, avec des projets de cours plutôt que des années de pratique professionnelle en TI.",
      'about.email': 'Courriel',
      'about.status': 'Statut',
      'about.status.v': 'Ouvert aux stages',
      'about.loc': 'Localisation',
      'about.lang': 'Langues',
      'about.lang.v': 'Français · Anglais intermédiaire',

      'stat.1': 'session du DEC',
      'stat.2': 'ans en génie électrique',
      'stat.3': 'projets de cours',
      'stat.4': 'accident sous ma direction',

      'pill.exp': 'Parcours',
      'exp.h1': 'Mon',
      'exp.h2': 'parcours',
      'exp.now': 'en cours',
      'exp.badge.study': 'Formation',
      'exp.badge.job': 'Emploi',
      'exp2.title': 'DEC en programmation informatique — 2e session',
      'exp2.b1': 'Programmation orientée objet en Java : classes, héritage, encapsulation, exceptions.',
      'exp2.b2': 'Développement web : HTML5 sémantique, CSS3 (Flexbox, Grid, responsive), JavaScript côté client.',
      'exp2.b3': 'Bases de données relationnelles : modèle entité-association, normalisation, requêtes SQL.',
      'exp2.b4': "Algorithmique, structures de base, débogage méthodique et projets d'équipe.",
      'exp1.title': "Ingénieur d'exploitation et de maintenance des réseaux électriques",
      'exp1.org': "— Société Nationale de l'Électricité et du Gaz, Algérie",
      'exp1.b1': "Gestion et maintenance des réseaux MT/BT sur des centaines de kilomètres d'infrastructures aériennes et souterraines.",
      'exp1.b2': 'Diagnostic et résolution des pannes, rétablissement du courant en conformité avec les normes de sécurité.',
      'exp1.b3': 'Supervision de la mise en service et du suivi de performance des postes et transformateurs.',
      'exp1.b4': "Plus de 300 travaux programmés et interventions d'urgence coordonnés par an.",
      'exp1.b5': "Supervision d'une équipe de 17 techniciens — zéro accident sous ma direction.",

      'pill.proj': 'Projets',
      'proj.h1': 'Mes',
      'proj.h2': 'projets',
      'filter.all': 'Tout',
      'filter.pro': 'Professionnel',
      'filter.course': 'Projets de cours',

      'p1.cat': 'Professionnel',
      'p1.title': 'Poste source 80 MVA — 60/30 kV',
      'p1.desc': "Pilotage de l'étude et de la mise en œuvre d'un poste source de 80 MVA, renforçant la capacité et la fiabilité du réseau.",
      'p1.m1': 'puissance installée',
      'p1.m2': 'transformation',
      'p2.cat': 'Professionnel',
      'p2.title': 'Support de nidification anti-aviaire',
      'p2.desc': "Conception d'un support de nidification innovant pour prévenir les pannes causées par les oiseaux sur les lignes MT.",
      'p2.m1': 'incidents aviaires',
      'p2.m2': 'réseau concerné',
      'p3.cat': 'Professionnel',
      'p3.title': "Banc d'essai d'isolement de transformateurs",
      'p3.desc': "Prototype de banc d'essai pour diagnostiquer les équipements endommagés et optimiser la maintenance.",
      'p3.m1': 'transformateurs testés',
      'p3.m2': 'validé',
      'p4.cat': 'Projet de cours',
      'p4.title': 'Application de gestion en Java',
      'p4.desc': 'Application console structurée en classes : héritage, encapsulation, collections et gestion des exceptions, avec menus et validation des saisies.',
      'p4.m1': 'langage',
      'p4.m2': 'concepts',
      'p5.cat': 'Projet de cours',
      'p5.title': 'Site web responsive',
      'p5.desc': 'Site multi-pages en HTML5 et CSS3 : Flexbox et Grid, adaptation mobile, formulaires validés et interactions JavaScript.',
      'p5.m1': 'mobile first',
      'p5.m2': 'bases',
      'p6.cat': 'Projet de cours',
      'p6.title': 'Base de données relationnelle',
      'p6.desc': 'Schéma entité-association, normalisation, création des tables et jeu de requêtes SQL : jointures, filtres, regroupements.',
      'p6.m1': 'requêtes',
      'p6.m2': 'modélisation',

      'pill.skills': 'Compétences',
      'skills.h1': 'Mes',
      'skills.h2': 'compétences',
      'sk1.t': 'Programmation',
      'sk1.i1': 'Java — POO, héritage, collections',
      'sk1.i2': 'Algorithmique et structures de base',
      'sk1.i3': 'Débogage et tests manuels',
      'sk1.i4': 'Python — scripts de base',
      'sk1.i5': 'Git / GitHub',
      'sk2.t': 'Développement web',
      'sk2.i1': 'HTML5 sémantique',
      'sk2.i2': 'CSS3 — Flexbox, Grid, responsive',
      'sk2.i3': 'Formulaires et validation',
      'sk2.i4': 'JavaScript — DOM et événements',
      'sk2.i5': 'Accessibilité de base',
      'sk3.t': 'Bases de données',
      'sk3.i1': 'Modèle entité-association',
      'sk3.i2': 'SQL — SELECT, JOIN, INSERT',
      'sk3.i3': 'Normalisation et intégrité',
      'sk3.i4': 'Agrégations — GROUP BY',
      'sk3.i5': 'SQL Server / MySQL',
      'sk4.t': 'Génie électrique',
      'sk4.i1': 'Exploitation HT 60 kV, postes',
      'sk4.i2': 'Protection des réseaux, relais',
      'sk4.i3': 'SCADA, Micro SCADA, GE F650',
      'sk4.i4': 'AutoCAD, MATLAB',
      'sk4.i5': 'Habilitations HC · LC · BR',
      'skills.note': 'Niveaux selon ma progression réelle au DEC (2e session) : 4 points = pratiqué et évalué en cours · 2 points = vu et exercé · 1 point = découvert.',

      'pill.edu': 'Formation',
      'edu.h1': 'Ma',
      'edu.h2': 'formation',
      'edu.now': 'En cours',
      'ed1.t': 'DEC — Programmation informatique (2e session)',
      'ed2.t': 'Programme Passerelle en Génie',
      'ed3.t': "Programme d'accès au marché du travail canadien",
      'ed4.t': 'Exploitation des réseaux haute tension',
      'ed5.t': 'Protection numérique des réseaux HT',
      'ed8.t': 'Maîtrise en génie électrique — Réseaux',
      'ed9.t': "Diplôme d'ingénieur en génie électrique",

      'pill.contact': 'Contact',
      'contact.h1': 'Travaillons',
      'contact.h2': 'ensemble',
      'contact.lead': 'Vous cherchez un stagiaire motivé, rigoureux, avec un vrai bagage technique ? Écrivez-moi — je réponds rapidement.',
      'contact.email': 'Courriel',
      'contact.phone': 'Téléphone',
      'contact.cv': 'Curriculum vitæ',
      'contact.cv.v': 'Télécharger le PDF',

      'form.name': 'Nom',
      'form.email': 'Courriel',
      'form.msg': 'Message',
      'form.send': 'Envoyer',
      'form.subject': 'Portfolio — Nouveau message',
      'form.sending': 'Envoi en cours…',
      'form.ok': 'Message envoyé. Merci — je vous réponds sous 24 à 48 h.',
      'form.err': 'L’envoi a échoué. Réessayez ou écrivez à hallil.halim.otta@gmail.com.',
      'form.mailto': 'Écrire directement →',
      'form.note': 'Réponse sous 24 à 48 h · vos coordonnées restent confidentielles.',

      'foot.top': 'Retour en haut'
    },

    en: {
      'meta.desc': 'Computer Programming student (2nd term, La Cité College, Ottawa). 13 years of electrical engineering transitioning into software development.',
      'a11y.skip': 'Skip to content',

      'profile.badge': 'Open to internships',
      'profile.hi': "Hi, I'm",
      'profile.role': 'Computer Programming Student',
      'profile.cta1': 'Contact me',
      'profile.cta2': 'Download CV',
      'profile.lang': 'FR · EN',

      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.exp': 'Experience',
      'nav.proj': 'Projects',
      'nav.skills': 'Skills',
      'nav.edu': 'Education',
      'nav.contact': 'Contact',

      'pill.home': 'Home',
      'hero.l1': "I'm Halim,",
      'hero.l2': 'a computer programming student',
      'hero.l3': 'based in Ottawa',
      'hero.lede': 'Second term of the Computer Programming DEC at La Cité College. I come from electrical engineering — 13 years on high-voltage networks — and I bring that rigour to code.',
      'hero.cta1': 'Contact me',
      'hero.cta2': 'View my projects',

      'strip.1': 'source substation',
      'strip.2': 'bird incidents',
      'strip.3': 'transformers tested',
      'strip.4': 'OOP',
      'strip.5': 'data modelling',

      'pill.about': 'About',
      'about.h1': 'About',
      'about.h2': 'me',
      'about.lead': 'I am in my second term of the Computer Programming DEC at La Cité College in Ottawa. I am learning the foundations of the trade — Java, web development, databases — after 13 years operating high-voltage electrical networks.',
      'about.body': "That experience gave me a method: diagnose before fixing, document what you do, and never ship something you don't understand. I now apply it to learning code, through coursework rather than years of professional IT experience.",
      'about.email': 'Email',
      'about.status': 'Status',
      'about.status.v': 'Open to internships',
      'about.loc': 'Location',
      'about.lang': 'Languages',
      'about.lang.v': 'French · Intermediate English',

      'stat.1': 'term of the DEC',
      'stat.2': 'years in electrical engineering',
      'stat.3': 'coursework projects',
      'stat.4': 'injuries under my leadership',

      'pill.exp': 'Experience',
      'exp.h1': 'My',
      'exp.h2': 'experience',
      'exp.now': 'present',
      'exp.badge.study': 'Education',
      'exp.badge.job': 'Employment',
      'exp2.title': 'Computer Programming DEC — 2nd term',
      'exp2.b1': 'Object-oriented programming in Java: classes, inheritance, encapsulation, exceptions.',
      'exp2.b2': 'Web development: semantic HTML5, CSS3 (Flexbox, Grid, responsive), client-side JavaScript.',
      'exp2.b3': 'Relational databases: entity-relationship modelling, normalisation, SQL queries.',
      'exp2.b4': 'Algorithms, basic structures, methodical debugging and team projects.',
      'exp1.title': 'Electrical Network Operations & Maintenance Engineer',
      'exp1.org': '— National Electricity & Gas Distribution Company, Algeria',
      'exp1.b1': 'Managed and maintained MV/LV networks across hundreds of kilometres of overhead and underground infrastructure.',
      'exp1.b2': 'Diagnosed and resolved faults, restoring power while meeting safety and operating standards.',
      'exp1.b3': 'Oversaw commissioning and performance monitoring of substations and transformers.',
      'exp1.b4': 'Coordinated 300+ planned works and emergency interventions per year.',
      'exp1.b5': 'Supervised a team of 17 technicians — zero injuries under my leadership.',

      'pill.proj': 'Projects',
      'proj.h1': 'My',
      'proj.h2': 'projects',
      'filter.all': 'All',
      'filter.pro': 'Professional',
      'filter.course': 'Coursework',

      'p1.cat': 'Professional',
      'p1.title': '80 MVA Source Substation — 60/30 kV',
      'p1.desc': 'Led the study and implementation of an 80 MVA source substation, strengthening network capacity and reliability.',
      'p1.m1': 'installed capacity',
      'p1.m2': 'transformation',
      'p2.cat': 'Professional',
      'p2.title': 'Anti-bird Nesting Support',
      'p2.desc': 'Designed an innovative nesting support to prevent bird-related outages on MV lines.',
      'p2.m1': 'bird incidents',
      'p2.m2': 'network concerned',
      'p3.cat': 'Professional',
      'p3.title': 'Transformer Insulation Test Bench',
      'p3.desc': 'Prototype test bench to diagnose damaged equipment and optimise maintenance.',
      'p3.m1': 'transformers tested',
      'p3.m2': 'validated',
      'p4.cat': 'Coursework',
      'p4.title': 'Java Management Application',
      'p4.desc': 'Console application structured into classes: inheritance, encapsulation, collections and exception handling, with menus and input validation.',
      'p4.m1': 'language',
      'p4.m2': 'concepts',
      'p5.cat': 'Coursework',
      'p5.title': 'Responsive Website',
      'p5.desc': 'Multi-page site in HTML5 and CSS3: Flexbox and Grid, mobile adaptation, validated forms and JavaScript interactions.',
      'p5.m1': 'mobile first',
      'p5.m2': 'foundations',
      'p6.cat': 'Coursework',
      'p6.title': 'Relational Database',
      'p6.desc': 'Entity-relationship schema, normalisation, table creation and a set of SQL queries: joins, filters, grouping.',
      'p6.m1': 'queries',
      'p6.m2': 'modelling',

      'pill.skills': 'Skills',
      'skills.h1': 'My',
      'skills.h2': 'skills',
      'sk1.t': 'Programming',
      'sk1.i1': 'Java — OOP, inheritance, collections',
      'sk1.i2': 'Algorithms and basic structures',
      'sk1.i3': 'Debugging and manual testing',
      'sk1.i4': 'Python — basic scripts',
      'sk1.i5': 'Git / GitHub',
      'sk2.t': 'Web development',
      'sk2.i1': 'Semantic HTML5',
      'sk2.i2': 'CSS3 — Flexbox, Grid, responsive',
      'sk2.i3': 'Forms and validation',
      'sk2.i4': 'JavaScript — DOM and events',
      'sk2.i5': 'Basic accessibility',
      'sk3.t': 'Databases',
      'sk3.i1': 'Entity-relationship modelling',
      'sk3.i2': 'SQL — SELECT, JOIN, INSERT',
      'sk3.i3': 'Normalisation and integrity',
      'sk3.i4': 'Aggregations — GROUP BY',
      'sk3.i5': 'SQL Server / MySQL',
      'sk4.t': 'Electrical engineering',
      'sk4.i1': 'HV 60 kV operations, substations',
      'sk4.i2': 'Network protection, relays',
      'sk4.i3': 'SCADA, Micro SCADA, GE F650',
      'sk4.i4': 'AutoCAD, MATLAB',
      'sk4.i5': 'Authorizations HC · LC · BR',
      'skills.note': 'Levels reflect my actual progress in the DEC (2nd term): 4 dots = practised and graded in class · 2 dots = covered and exercised · 1 dot = introduced.',

      'pill.edu': 'Education',
      'edu.h1': 'My',
      'edu.h2': 'education',
      'edu.now': 'Ongoing',
      'ed1.t': 'DEC — Computer Programming (2nd term)',
      'ed2.t': 'Engineering Connections Program',
      'ed3.t': 'Canadian Job Market Access Program',
      'ed4.t': 'High Voltage Network Operation',
      'ed5.t': 'Digital Protection of HV Networks',
      'ed8.t': 'Masters in Electrical Engineering — Networks',
      'ed9.t': 'Diploma in Electrical Engineering',

      'pill.contact': 'Contact',
      'contact.h1': "Let's work",
      'contact.h2': 'together',
      'contact.lead': 'Looking for a motivated, rigorous intern with real technical grounding? Write to me — I reply quickly.',
      'contact.email': 'Email',
      'contact.phone': 'Phone',
      'contact.cv': 'Curriculum vitae',
      'contact.cv.v': 'Download PDF',

      'form.name': 'Name',
      'form.email': 'Email',
      'form.msg': 'Message',
      'form.send': 'Send',
      'form.subject': 'Portfolio — New message',
      'form.sending': 'Sending…',
      'form.ok': 'Message sent. Thanks — I’ll reply within 24 to 48 hours.',
      'form.err': 'Sending failed. Please try again or email hallil.halim.otta@gmail.com.',
      'form.mailto': 'Email directly →',
      'form.note': 'Reply within 24–48 h · your details stay private.',

      'foot.top': 'Back to top'
    }
  };

  const html = document.documentElement;
  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.prototype.slice.call((c || document).querySelectorAll(s));
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============================================================
     1. ARRIÈRE-PLAN DYNAMIQUE — constellation de particules
     ============================================================ */
  (function background() {
    const canvas = $('#bgCanvas');
    if (!canvas || reduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1;
    let particles = [];
    const pointer = { x: -9999, y: -9999, active: false };

    function palette() {
      const dark = html.getAttribute('data-theme') === 'dark';
      return dark
        ? { dot: '59,130,246', link: '34,211,238', a1: 0.55, a2: 0.22 }
        : { dot: '37,99,235', link: '6,182,212', a1: 0.34, a2: 0.16 };
    }

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function build() {
      const density = w < 700 ? 16000 : 12000;
      const count = Math.min(96, Math.max(26, Math.round((w * h) / density)));
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 1.7 + 0.8
        });
      }
    }

    function draw() {
      const c = palette();
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;

        // répulsion douce autour du curseur
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 20000 && d2 > 0.01) {
            const f = (1 - d2 / 20000) * 0.9;
            const d = Math.sqrt(d2);
            p.x += (dx / d) * f;
            p.y += (dy / d) * f;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + c.dot + ',' + c.a1 + ')';
        ctx.fill();
      }

      // liens
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 20000) {
            const alpha = c.a2 * (1 - d2 / 20000);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = 'rgba(' + c.link + ',' + alpha + ')';
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    }

    window.addEventListener('resize', size, { passive: true });
    window.addEventListener('pointermove', function (e) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }, { passive: true });
    window.addEventListener('pointerleave', function () { pointer.active = false; });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) pointer.active = false;
    });

    size();
    requestAnimationFrame(draw);
  })();

  /* ============================================================
     2. THÈME
     ============================================================ */
  const THEME_KEY = 'hh2-theme';
  const LANG_KEY = 'hh2-lang';

  function setTheme(t) {
    html.setAttribute('data-theme', t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#070C16' : '#F8FAFC');
  }

  (function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    setTheme(saved || 'dark');
  })();

  $('#themeToggle').addEventListener('click', function () {
    setTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  /* ============================================================
     3. LANGUE
     ============================================================ */
  function setLang(lang) {
    const dict = I18N[lang] || I18N.fr;
    html.setAttribute('lang', lang);
    html.setAttribute('data-lang', lang);

    $$('[data-i18n]').forEach(function (el) {
      const k = el.getAttribute('data-i18n');
      if (dict[k] != null) el.textContent = dict[k];
    });
    $$('[data-i18n-content]').forEach(function (el) {
      const k = el.getAttribute('data-i18n-content');
      if (dict[k] != null) el.setAttribute('content', dict[k]);
    });

    // le CV suit la langue
    $$('[data-cv-href]').forEach(function (a) {
      a.setAttribute('href', lang === 'en'
        ? 'assets/CV_Halim_Hallil_English.pdf'
        : 'assets/CV_Halim_Hallil_Francais.pdf');
    });

    // libellés des icônes du rail
    const railLabels = {
      fr: ['Accueil', 'À propos', 'Parcours', 'Projets', 'Compétences', 'Formation', 'Contact'],
      en: ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact']
    };
    $$('.rail__link').forEach(function (a, i) {
      const label = railLabels[lang][i];
      if (label) { a.setAttribute('aria-label', label); }
    });

    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  (function initLang() {
    let saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    if (!saved) {
      const nav = (navigator.language || 'fr').toLowerCase();
      saved = nav.indexOf('fr') === 0 ? 'fr' : 'en';
    }
    setLang(saved);
  })();

  $('#langToggle').addEventListener('click', function () {
    setLang(html.getAttribute('data-lang') === 'en' ? 'fr' : 'en');
  });

  /* ============================================================
     4. MENU PLEIN ÉCRAN
     ============================================================ */
  const menuBtn = $('#menuBtn');
  const overlay = $('#menuOverlay');

  function closeMenu() {
    overlay.hidden = true;
    menuBtn.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  function openMenu() {
    overlay.hidden = false;
    menuBtn.classList.add('is-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  menuBtn.addEventListener('click', function () {
    if (overlay.hidden) openMenu(); else closeMenu();
  });
  $$('#menuOverlay a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !overlay.hidden) closeMenu();
  });

  /* ============================================================
     5. PROGRESSION + RAIL ACTIF
     ============================================================ */
  const bar = $('#progressBar');
  const sections = $$('section[id]');
  const railLinks = $$('.rail__link');
  let ticking = false;

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';

    // section active
    let current = sections[0] ? sections[0].id : '';
    const mid = y + window.innerHeight * 0.35;
    sections.forEach(function (s) {
      if (s.offsetTop <= mid) current = s.id;
    });
    railLinks.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-section') === current);
    });

    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ============================================================
     6. RÉVÉLATION
     ============================================================ */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ============================================================
     7. FILTRES PROJETS
     ============================================================ */
  const filters = $$('.filter');
  const cards = $$('.card');

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const f = btn.getAttribute('data-filter');
      filters.forEach(function (b) {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      cards.forEach(function (c) {
        const show = f === 'all' || c.getAttribute('data-cat') === f;
        c.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ============================================================
     8. DÉFILEMENT ANCRÉ (compense l'absence de offset)
     ============================================================ */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const id = a.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 20;
      window.scrollTo({ top: top, behavior: reduced ? 'auto' : 'smooth' });
      history.replaceState(null, '', id);
    });
  });

  /* ============================================================
     9. FORMULAIRE — envoi via Web3Forms (pas de backend)
     ============================================================ */
  const form = $('#contactForm');
  const formStatus = $('#formStatus');
  const submitBtn = form.querySelector('button[type="submit"]');
  const subjectField = $('#cfSubject');

  function t(key) {
    const dict = I18N[html.getAttribute('data-lang')] || I18N.fr;
    return dict[key] || '';
  }

  function setFormStatus(kind, key) {
    formStatus.className = 'cform__status cform__status--' + kind;
    formStatus.textContent = t(key);
    if (kind === 'err') {
      const link = document.createElement('a');
      link.href = 'mailto:hallil.halim.otta@gmail.com';
      link.textContent = ' ' + t('form.mailto');
      formStatus.appendChild(link);
    }
    formStatus.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (subjectField) subjectField.value = t('form.subject') || subjectField.value;

    // Web3Forms attend un payload JSON (le multipart est rejeté)
    const payload = {};
    new FormData(form).forEach(function (value, key) {
      if (key !== 'botcheck') payload[key] = value;
    });
    const honey = form.querySelector('[name="botcheck"]');
    payload.botcheck = honey ? honey.checked : false;

    submitBtn.disabled = true;
    submitBtn.textContent = t('form.sending');
    setFormStatus('pending', 'form.sending');

    fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (!res.ok || !data.success) throw new Error(data.message || 'HTTP ' + res.status);
          return data;
        });
      })
      .then(function () {
        form.reset();
        setFormStatus('ok', 'form.ok');
      })
      .catch(function () {
        setFormStatus('err', 'form.err');
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = t('form.send');
      });
  });

})();
