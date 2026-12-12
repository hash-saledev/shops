/* ============================================================
   Sakura Roll — script.js
   Vanilla ES6+. Everything is scoped inside one IIFE:
   state · i18n binding · theme · menu · cart · coupons ·
   auth (demo) · checkout (demo) · UI effects.
   ============================================================ */
(function () {
  'use strict';

  /* ==========================================================
     1. DATA
     ========================================================== */

  const SHIPPING = 12;        // AED
  const FREE_FROM = 150;      // free delivery from this subtotal

  const DISHES = [
    {
      id: 'philadelphia', cat: 'rolls', price: 42, weight: 280, badge: 'hit', pop: 98,
      img: 'images/rolls-philadelphia.jpg', color: '#ffb4a2', emoji: '🍣',
      name: { en: 'Philadelphia Classic', ru: 'Филадельфия классик', ar: 'فيلادلفيا كلاسيك' },
      desc: {
        en: 'Salmon, cream cheese and cucumber — the roll everyone orders twice.',
        ru: 'Лосось, сливочный сыр и огурец — ролл, который заказывают дважды.',
        ar: 'سالمون وجبن كريمي وخيار — الرول اللي الكل يطلبه مرتين.'
      },
      ing: {
        en: ['Salmon', 'Cream cheese', 'Cucumber', 'Rice', 'Nori'],
        ru: ['Лосось', 'Сливочный сыр', 'Огурец', 'Рис', 'Нори'],
        ar: ['سالمون', 'جبن كريمي', 'خيار', 'رز', 'نوري']
      }
    },
    {
      id: 'california', cat: 'rolls', price: 38, weight: 270, badge: '', pop: 92,
      img: 'images/rolls-california.jpg', color: '#ffd6a5', emoji: '🍥',
      name: { en: 'California Crab', ru: 'Калифорния с крабом', ar: 'كاليفورنيا بالسلطعون' },
      desc: {
        en: 'Snow crab, avocado and tobiko, rolled in sesame.',
        ru: 'Краб, авокадо и тобико в кунжуте.',
        ar: 'سلطعون وأفوكادو وتوبيكو ملفوف بالسمسم.'
      },
      ing: {
        en: ['Crab', 'Avocado', 'Tobiko', 'Cucumber', 'Sesame'],
        ru: ['Краб', 'Авокадо', 'Тобико', 'Огурец', 'Кунжут'],
        ar: ['سلطعون', 'أفوكادو', 'توبيكو', 'خيار', 'سمسم']
      }
    },
    {
      id: 'dragon', cat: 'rolls', price: 46, weight: 300, badge: 'hit', pop: 90,
      img: 'images/rolls-dragon.jpg', color: '#b5e48c', emoji: '🍣',
      name: { en: 'Dragon Roll', ru: 'Дракон ролл', ar: 'دراغون رول' },
      desc: {
        en: 'Eel and cucumber inside, avocado and unagi sauce on top.',
        ru: 'Угорь и огурец внутри, авокадо и соус унаги сверху.',
        ar: 'أنغيلا وخيار من داخل، وأفوكادو وصوص أوناغي فوق.'
      },
      ing: {
        en: ['Eel', 'Cucumber', 'Avocado', 'Unagi sauce', 'Rice'],
        ru: ['Угорь', 'Огурец', 'Авокадо', 'Соус унаги', 'Рис'],
        ar: ['أنغيلا', 'خيار', 'أفوكادو', 'صوص أوناغي', 'رز']
      }
    },
    {
      id: 'spicy-tuna', cat: 'rolls', price: 40, weight: 260, badge: 'spicy', pop: 88,
      img: 'images/rolls-spicy-tuna.jpg', color: '#ff9a9e', emoji: '🌶️',
      name: { en: 'Spicy Tuna', ru: 'Острый тунец', ar: 'تونة حارة' },
      desc: {
        en: 'Tuna with chili mayo and crispy onion. It really is hot.',
        ru: 'Тунец с чили-майонезом и хрустящим луком. Правда острый.',
        ar: 'تونة مع مايونيز حار وبصل مقرمش. صدق حار.'
      },
      ing: {
        en: ['Tuna', 'Chili mayo', 'Crispy onion', 'Rice', 'Nori'],
        ru: ['Тунец', 'Чили-майонез', 'Хрустящий лук', 'Рис', 'Нори'],
        ar: ['تونة', 'مايونيز حار', 'بصل مقرمش', 'رز', 'نوري']
      }
    },
    {
      id: 'unagi', cat: 'rolls', price: 48, weight: 250, badge: '', pop: 84,
      img: 'images/rolls-unagi.jpg', color: '#e0c3a0', emoji: '🍣',
      name: { en: 'Unagi Roll', ru: 'Унаги ролл', ar: 'أوناغي رول' },
      desc: {
        en: 'Smoked eel, avocado and teriyaki glaze.',
        ru: 'Копчёный угорь, авокадо и глазурь терияки.',
        ar: 'أنغيلا مدخنة وأفوكادو مع صوص تيرياكي.'
      },
      ing: {
        en: ['Smoked eel', 'Avocado', 'Teriyaki', 'Rice', 'Nori'],
        ru: ['Копчёный угорь', 'Авокадо', 'Терияки', 'Рис', 'Нори'],
        ar: ['أنغيلا مدخنة', 'أفوكادو', 'تيرياكي', 'رز', 'نوري']
      }
    },
    {
      id: 'veggie', cat: 'rolls', price: 28, weight: 240, badge: 'veg', pop: 76,
      img: 'images/rolls-veggie.jpg', color: '#b7e4c7', emoji: '🥑',
      name: { en: 'Veggie Roll', ru: 'Овощной ролл', ar: 'رول نباتي' },
      desc: {
        en: 'Avocado, mango, cucumber and pickled radish.',
        ru: 'Авокадо, манго, огурец и маринованный дайкон.',
        ar: 'أفوكادو ومانجو وخيار وفجل مخلل.'
      },
      ing: {
        en: ['Avocado', 'Mango', 'Cucumber', 'Pickled radish', 'Rice'],
        ru: ['Авокадо', 'Манго', 'Огурец', 'Маринованный дайкон', 'Рис'],
        ar: ['أفوكادو', 'مانجو', 'خيار', 'فجل مخلل', 'رز']
      }
    },
    {
      id: 'salmon-nigiri', cat: 'nigiri', price: 22, weight: 80, badge: '', pop: 80,
      img: 'images/nigiri-salmon.jpg', color: '#ffcad4', emoji: '🍙',
      name: { en: 'Salmon Nigiri', ru: 'Нигири с лососем', ar: 'نيغيري سالمون' },
      desc: {
        en: 'Two pieces of fresh salmon on hand-pressed rice.',
        ru: 'Два кусочка свежего лосося на рисе ручной лепки.',
        ar: 'قطعتين سالمون طازج على رز مضغوط باليد.'
      },
      ing: {
        en: ['Salmon', 'Rice', 'Wasabi'],
        ru: ['Лосось', 'Рис', 'Васаби'],
        ar: ['سالمون', 'رز', 'واسابي']
      }
    },
    {
      id: 'ebi-nigiri', cat: 'nigiri', price: 24, weight: 80, badge: '', pop: 78,
      img: 'images/nigiri-ebi.jpg', color: '#ffd0b5', emoji: '🍤',
      name: { en: 'Ebi Nigiri', ru: 'Нигири с креветкой', ar: 'نيغيري روبيان' },
      desc: {
        en: 'Sweet shrimp with a touch of yuzu salt.',
        ru: 'Сладкая креветка с щепоткой соли юдзу.',
        ar: 'روبيان حلو مع رشة ملح يوزو.'
      },
      ing: {
        en: ['Shrimp', 'Rice', 'Yuzu salt'],
        ru: ['Креветка', 'Рис', 'Соль юдзу'],
        ar: ['روبيان', 'رز', 'ملح يوزو']
      }
    },
    {
      id: 'tuna-nigiri', cat: 'nigiri', price: 24, weight: 80, badge: '', pop: 82,
      img: 'images/nigiri-tuna.jpg', color: '#ff8f8f', emoji: '🍣',
      name: { en: 'Tuna Nigiri', ru: 'Нигири с тунцом', ar: 'نيغيري تونة' },
      desc: {
        en: 'Lean akami tuna, sliced thin over warm rice.',
        ru: 'Тунец аками, тонко нарезанный на тёплом рисе.',
        ar: 'تونة أكامي مقطعة رقيقة على رز دافي.'
      },
      ing: {
        en: ['Tuna', 'Rice', 'Wasabi'],
        ru: ['Тунец', 'Рис', 'Васаби'],
        ar: ['تونة', 'رز', 'واسابي']
      }
    },
    {
      id: 'set-sakura', cat: 'sets', price: 120, weight: 1200, badge: 'hit', pop: 95,
      img: 'images/set-sakura.jpg', color: '#ffc971', emoji: '🍱',
      name: { en: 'Sakura Set', ru: 'Сет «Сакура»', ar: 'سيت ساكورا' },
      desc: {
        en: '32 pieces: Philadelphia, California, spicy tuna and salmon nigiri.',
        ru: '32 кусочка: Филадельфия, Калифорния, острый тунец и нигири с лососем.',
        ar: '32 قطعة: فيلادلفيا، كاليفورنيا، تونة حارة ونيغيري سالمون.'
      },
      ing: {
        en: ['32 pieces', '4 kinds', 'Serves 2–3', 'Soy & wasabi'],
        ru: ['32 кусочка', '4 вида', 'На 2–3 человек', 'Соевый соус и васаби'],
        ar: ['32 قطعة', '4 أنواع', 'تكفي 2–3', 'صوص صويا وواسابي']
      }
    },
    {
      id: 'set-tokyo', cat: 'sets', price: 145, weight: 1400, badge: '', pop: 89,
      img: 'images/set-tokyo.jpg', color: '#a2d2ff', emoji: '🥢',
      name: { en: 'Tokyo Set', ru: 'Сет «Токио»', ar: 'سيت طوكيو' },
      desc: {
        en: '40 pieces of rolls and nigiri for a big table.',
        ru: '40 кусочков роллов и нигири для большой компании.',
        ar: '40 قطعة رولات ونيغيري لطاولة كبيرة.'
      },
      ing: {
        en: ['40 pieces', '6 kinds', 'Serves 3–4', 'Soy & wasabi'],
        ru: ['40 кусочков', '6 видов', 'На 3–4 человек', 'Соевый соус и васаби'],
        ar: ['40 قطعة', '6 أنواع', 'تكفي 3–4', 'صوص صويا وواسابي']
      }
    },
    {
      id: 'set-dubai', cat: 'sets', price: 165, weight: 1500, badge: 'new', pop: 93,
      img: 'images/set-dubai.jpg', color: '#cdb4db', emoji: '🍱',
      name: { en: 'Dubai Set', ru: 'Сет «Дубай»', ar: 'سيت دبي' },
      desc: {
        en: '48 pieces with gold-leaf salmon roll and crab. Made for sharing.',
        ru: '48 кусочков: ролл с лососем и золотой крошкой, краб. На компанию.',
        ar: '48 قطعة مع رول سالمون بورق ذهب وسلطعون. للتشارك.'
      },
      ing: {
        en: ['48 pieces', '7 kinds', 'Serves 4–5', 'Gold leaf'],
        ru: ['48 кусочков', '7 видов', 'На 4–5 человек', 'Золотая крошка'],
        ar: ['48 قطعة', '7 أنواع', 'تكفي 4–5', 'ورق ذهب']
      }
    },
    {
      id: 'soup-miso', cat: 'soups', price: 16, weight: 300, badge: 'veg', pop: 70,
      img: 'images/soup-miso.jpg', color: '#ffe5a0', emoji: '🍜',
      name: { en: 'Miso Soup', ru: 'Мисо-суп', ar: 'شوربة ميسو' },
      desc: {
        en: 'White miso, tofu, wakame and spring onion.',
        ru: 'Белый мисо, тофу, вакаме и зелёный лук.',
        ar: 'ميسو أبيض مع توفو وواكامي وبصل أخضر.'
      },
      ing: {
        en: ['White miso', 'Tofu', 'Wakame', 'Spring onion'],
        ru: ['Белый мисо', 'Тофу', 'Вакаме', 'Зелёный лук'],
        ar: ['ميسو أبيض', 'توفو', 'واكامي', 'بصل أخضر']
      }
    },
    {
      id: 'soup-tomyam', cat: 'soups', price: 32, weight: 350, badge: 'spicy', pop: 86,
      img: 'images/soup-tomyam.jpg', color: '#ffb677', emoji: '🍲',
      name: { en: 'Tom Yum with Prawns', ru: 'Том Ям с креветками', ar: 'توم يام بالروبيان' },
      desc: {
        en: 'Hot and sour broth, prawns, mushrooms and lemongrass.',
        ru: 'Острый и кислый бульон, креветки, грибы и лемонграсс.',
        ar: 'شوربة حارة وحامضة مع روبيان ومشروم وليمون جراس.'
      },
      ing: {
        en: ['Prawns', 'Mushrooms', 'Lemongrass', 'Coconut milk'],
        ru: ['Креветки', 'Грибы', 'Лемонграсс', 'Кокосовое молоко'],
        ar: ['روبيان', 'مشروم', 'ليمون جراس', 'حليب جوز الهند']
      }
    },
    {
      id: 'green-tea', cat: 'drinks', price: 10, weight: 250, badge: 'veg', pop: 68,
      img: 'images/drink-green-tea.jpg', color: '#b7e4c7', emoji: '🍵',
      name: { en: 'Green Tea', ru: 'Зелёный чай', ar: 'شاي أخضر' },
      desc: {
        en: 'Sencha, brewed fresh and served warm.',
        ru: 'Сенча, заваривается свежей и подаётся тёплой.',
        ar: 'شاي سنتشا طازج، يقدم دافي.'
      },
      ing: {
        en: ['Sencha', 'Hot water'],
        ru: ['Сенча', 'Горячая вода'],
        ar: ['سنتشا', 'ماي حار']
      }
    },
    {
      id: 'yuzu-lemonade', cat: 'drinks', price: 18, weight: 400, badge: 'new', pop: 74,
      img: 'images/drink-yuzu-lemonade.jpg', color: '#fff3a0', emoji: '🥤',
      name: { en: 'Yuzu Lemonade', ru: 'Лимонад юдзу', ar: 'ليمونادة يوزو' },
      desc: {
        en: 'House lemonade with yuzu, mint and a little honey.',
        ru: 'Домашний лимонад с юдзу, мятой и мёдом.',
        ar: 'ليمونادة البيت مع يوزو ونعنع وشوية عسل.'
      },
      ing: {
        en: ['Yuzu', 'Mint', 'Honey', 'Sparkling water'],
        ru: ['Юдзу', 'Мята', 'Мёд', 'Газированная вода'],
        ar: ['يوزو', 'نعنع', 'عسل', 'ماي غازي']
      }
    },
    {
      id: 'mango-mochi', cat: 'desserts', price: 20, weight: 120, badge: 'veg', pop: 72,
      img: 'images/dessert-mochi.jpg', color: '#ffd6e0', emoji: '🍡',
      name: { en: 'Mango Mochi', ru: 'Моти с манго', ar: 'موتشي مانجو' },
      desc: {
        en: 'Three soft rice cakes with mango cream.',
        ru: 'Три мягких рисовых моти с кремом из манго.',
        ar: 'ثلاث قطع موتشي طرية مع كريمة مانجو.'
      },
      ing: {
        en: ['Rice dough', 'Mango', 'Cream', 'Powdered sugar'],
        ru: ['Рисовое тесто', 'Манго', 'Сливки', 'Сахарная пудра'],
        ar: ['عجينة رز', 'مانجو', 'كريمة', 'سكر ناعم']
      }
    },
    {
      id: 'matcha-cheesecake', cat: 'desserts', price: 26, weight: 150, badge: 'new', pop: 79,
      img: 'images/dessert-matcha-cheesecake.jpg', color: '#c8e6a0', emoji: '🍰',
      name: { en: 'Matcha Cheesecake', ru: 'Чизкейк матча', ar: 'تشيز كيك ماتشا' },
      desc: {
        en: 'Light cheesecake with matcha and white chocolate.',
        ru: 'Лёгкий чизкейк с матчей и белым шоколадом.',
        ar: 'تشيز كيك خفيف مع ماتشا وشوكولاتة بيضا.'
      },
      ing: {
        en: ['Matcha', 'Cream cheese', 'White chocolate', 'Biscuit base'],
        ru: ['Матча', 'Сливочный сыр', 'Белый шоколад', 'Основа из печенья'],
        ar: ['ماتشا', 'جبن كريمي', 'شوكولاتة بيضا', 'قاعدة بسكويت']
      }
    }
  ];

  /* Demo coupons. Rules are checked on the client only. */
  const COUPONS = {
    SAKURA10: { code: 'SAKURA10', type: 'percent', value: 10, min: 60 },
    FREESHIP: { code: 'FREESHIP', type: 'shipping', value: 0, min: 0 },
    WELCOME20: { code: 'WELCOME20', type: 'percent', value: 20, min: 80, auth: true, first: true },
    SET15: { code: 'SET15', type: 'percent', value: 15, min: 120, needSet: true }
  };

  const CATEGORIES = [
    { id: 'all', icon: '🍱' },
    { id: 'rolls', icon: '🍣' },
    { id: 'nigiri', icon: '🍙' },
    { id: 'sets', icon: '🥢' },
    { id: 'soups', icon: '🍜' },
    { id: 'drinks', icon: '🥤' },
    { id: 'desserts', icon: '🍡' }
  ];

  /* ==========================================================
     2. HELPERS / STORAGE
     ========================================================== */

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const t = (key, params) => SR.t(key, params);
  const money = v => SR.money(v);
  const dishById = id => DISHES.find(d => d.id === id);
  const locale = () => SR.langs[state.lang].locale;

  /* localStorage never throws at us */
  const LS = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
    },
    del(key) {
      try { localStorage.removeItem(key); } catch (e) { /* private mode */ }
    }
  };

  const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedMQ.matches;
  if (reducedMQ.addEventListener) reducedMQ.addEventListener('change', e => { reduced = e.matches; });

  /* ==========================================================
     3. STATE
     ========================================================== */

  const state = {
    lang: 'ru',
    theme: 'light',
    cart: {},
    fav: [],
    coupon: null,
    orders: [],
    account: null,
    user: null,
    cat: 'all',
    sort: 'popular',
    filters: { spicy: false, veg: false, fav: false },
    q: '',
    quickId: null,
    quickQty: 1,
    authMode: 'register',
    checkout: { step: 1, method: 'card' }
  };

  /* DOM shortcuts */
  const el = {
    grid: $('#grid'), cats: $('#cats'), tickets: $('#tickets'), items: $('#items'),
    badge: $('#badge'), sub: $('#sub'), disc: $('#disc'), discRow: $('#discRow'),
    ship: $('#ship'), total: $('#total'), freeHint: $('#freeHint'),
    promoInput: $('#promoInput'), promoOn: $('#promoOn'),
    cart: $('#cart'), scrim: $('#scrim'), toasts: $('#toasts'),
    authModal: $('#authModal'), dishModal: $('#dishModal'),
    ckModal: $('#checkoutModal'), accModal: $('#accountModal'),
    hero: $('#hero'), toTop: $('#toTop'), langMenu: $('#langMenu')
  };

  /* ==========================================================
     4. BOOT
     ========================================================== */

  function init() {
    /* preferences */
    const savedLang = LS.get('sr_lang', null);
    state.lang = SR.dict[savedLang] ? savedLang : 'ru';
    SR.setLang(state.lang);

    const savedTheme = LS.get('sr_theme', null);
    state.theme = savedTheme === 'dark' || savedTheme === 'light'
      ? savedTheme
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    /* data */
    const cart = LS.get('sr_cart', {});
    if (cart && typeof cart === 'object') {
      Object.keys(cart).forEach(id => {
        if (dishById(id) && cart[id] > 0) state.cart[id] = Math.min(99, cart[id] | 0);
      });
    }
    const fav = LS.get('sr_fav', []);
    state.fav = Array.isArray(fav) ? fav.filter(id => dishById(id)) : [];
    state.coupon = LS.get('sr_coupon', null);
    state.account = LS.get('sr_account', null);
    state.user = LS.get('sr_user', null);
    const orders = LS.get('sr_orders', []);
    state.orders = Array.isArray(orders) ? orders.slice(0, 20) : [];

    if (state.coupon && !COUPONS[state.coupon]) state.coupon = null;

    applyTheme(state.theme);
    buildLangMenu();
    applyI18n();
    bindEvents();
    renderCats();
    renderTickets();
    renderCart();
    updateAuthUI();
    renderMenu(true);
  }

  /* ==========================================================
     5. THEME
     ========================================================== */

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const meta = $('#themeColor');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#171320' : '#fff8ef');
    const btn = $('#themeBtn');
    if (btn) btn.setAttribute('aria-pressed', String(theme === 'dark'));
    LS.set('sr_theme', theme);
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  }

  /* ==========================================================
     6. I18N
     ========================================================== */

  function applyI18n() {
    const meta = SR.langs[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = meta.dir;
    document.title = t('meta.title');

    $$('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
    $$('[data-i18n-placeholder]').forEach(node => { node.placeholder = t(node.dataset.i18nPlaceholder); });
    $$('[data-i18n-aria-label]').forEach(node => { node.setAttribute('aria-label', t(node.dataset.i18nAriaLabel)); });

    const code = $('#langCode');
    if (code) code.textContent = meta.code;
    $$('#langMenu [data-lang]').forEach(btn => {
      btn.setAttribute('aria-selected', String(btn.dataset.lang === state.lang));
    });

    const passBtn = $('#passToggle');
    if (passBtn) {
      passBtn.setAttribute('aria-label', t(passBtn.getAttribute('aria-pressed') === 'true' ? 'auth.hide' : 'auth.show'));
    }
    setAuthMode(state.authMode, true);
    setCheckoutLabels();
    updateFreeHint();
  }

  function setLang(lang) {
    if (!SR.dict[lang]) return;
    state.lang = lang;
    SR.setLang(lang);
    LS.set('sr_lang', lang);
    applyI18n();
    renderCats();
    renderTickets();
    renderCart();
    renderMenu(false);
    if (state.quickId) fillQuickView(state.quickId);
    if (state.checkout.step === 3 && el.ckModal.classList.contains('open')) fillReview();
    updateAuthUI();
  }

  function buildLangMenu() {
    el.langMenu.innerHTML = Object.keys(SR.langs).map(code => {
      const l = SR.langs[code];
      const flag = code === 'ru' ? '🇷🇺' : code === 'ar' ? '🇦🇪' : '🇬🇧';
      return `<button role="option" data-lang="${code}" aria-selected="false">
        <span><span class="lang-flag" aria-hidden="true">${flag}</span> ${l.label}</span>
        <b>${l.code}</b>
      </button>`;
    }).join('');
  }

  /* ==========================================================
     7. MENU / CATALOG
     ========================================================== */

  let menuToken = 0;

  function renderCats() {
    el.cats.innerHTML = CATEGORIES.map(c => `
      <button class="cat ${state.cat === c.id ? 'on' : ''}" data-cat="${c.id}"
        aria-pressed="${state.cat === c.id}">
        <span aria-hidden="true">${c.icon}</span>${t('cats.' + c.id)}
      </button>`).join('');
  }

  function visibleDishes() {
    const q = state.q.trim().toLowerCase();
    const list = DISHES.filter(d => {
      if (state.cat !== 'all' && d.cat !== state.cat) return false;
      if (state.filters.spicy && d.badge !== 'spicy') return false;
      if (state.filters.veg && d.badge !== 'veg') return false;
      if (state.filters.fav && !state.fav.includes(d.id)) return false;
      if (q) {
        const hay = [d.name.en, d.name.ru, d.name.ar, d.cat].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    list.sort((a, b) => {
      if (state.sort === 'cheap') return a.price - b.price;
      if (state.sort === 'expensive') return b.price - a.price;
      return b.pop - a.pop;
    });
    return list;
  }

  function badgeHTML(d) {
    if (!d.badge) return '';
    return `<span class="bdg ${d.badge}">${t('badge.' + d.badge)}</span>`;
  }

  function cardHTML(d, i) {
    const name = d.name[state.lang];
    const fav = state.fav.includes(d.id);
    return `<article class="dish" data-id="${d.id}" style="animation-delay:${Math.min(i * 35, 250)}ms">
      <button class="fav" data-fav="${d.id}" aria-pressed="${fav}" aria-label="${t('aria.fav')}">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20s-7.5-4.4-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3C19.5 15.6 12 20 12 20z"/></svg>
      </button>
      <div class="badges">${badgeHTML(d)}</div>
      <button class="dish-photo" data-open="${d.id}" aria-label="${t('aria.quick', { name })}">
        <span class="ph" style="--c:${d.color}" aria-hidden="true">${d.emoji}</span>
        <img src="${d.img}" alt="${name}" width="400" height="300" loading="lazy" decoding="async">
      </button>
      <div class="dish-body">
        <h3><button class="name-link" data-open="${d.id}">${name}</button></h3>
        <p class="meta">${t('cats.' + d.cat)} · ${d.weight} ${t('unit.g')}</p>
        <div class="row">
          <span class="price">${money(d.price)}</span>
          <button class="add" data-add="${d.id}" data-src="${d.img}" aria-label="${t('aria.add')}: ${name}">+</button>
        </div>
      </div>
    </article>`;
  }

  function skeletonHTML(n) {
    let out = '';
    for (let i = 0; i < n; i++) {
      out += `<article class="dish sk" aria-hidden="true">
        <div class="sk-box sk-photo"></div>
        <div class="sk-body">
          <div class="sk-line sk-box"></div>
          <div class="sk-line short sk-box"></div>
          <div class="sk-line tiny sk-box"></div>
        </div>
      </article>`;
    }
    return out;
  }

  function renderMenu(withSkeleton) {
    const token = ++menuToken;
    const list = visibleDishes();

    if (withSkeleton) {
      el.grid.innerHTML = skeletonHTML(Math.min(8, Math.max(4, list.length)));
    }

    const paint = () => {
      if (token !== menuToken) return;
      if (!list.length) {
        el.grid.innerHTML = `<div class="empty-state"><b>${t('menu.empty')}</b>${t('menu.emptyHint')}</div>`;
        return;
      }
      el.grid.innerHTML = list.map(cardHTML).join('');
    };

    if (withSkeleton && !reduced) setTimeout(paint, 280);
    else paint();
  }

  /* Image load fade + graceful fallback to the gradient placeholder */
  function watchImages(root) {
    root.addEventListener('load', e => {
      if (e.target.tagName === 'IMG') e.target.classList.add('loaded');
    }, true);
    root.addEventListener('error', e => {
      if (e.target.tagName === 'IMG') e.target.remove();
    }, true);
  }

  /* ==========================================================
     8. CART
     ========================================================== */

  const cartCount = () => Object.values(state.cart).reduce((a, b) => a + b, 0);
  const cartSubtotal = () => Object.keys(state.cart)
    .reduce((sum, id) => sum + (dishById(id) ? dishById(id).price * state.cart[id] : 0), 0);

  function cartHasSet() {
    return Object.keys(state.cart).some(id => dishById(id) && dishById(id).cat === 'sets');
  }

  /* Returns { ok, key, params } */
  function validateCoupon(coupon, sub) {
    if (!coupon) return { ok: false, key: 'toast.coupon.bad' };
    if (sub <= 0) return { ok: false, key: 'toast.cart.empty' };
    if (coupon.min && sub < coupon.min) {
      return { ok: false, key: 'toast.coupon.min', params: { code: coupon.code, x: money(coupon.min) } };
    }
    if (coupon.auth && !state.user) return { ok: false, key: 'toast.coupon.login', params: { code: coupon.code } };
    if (coupon.first && state.orders.length > 0) return { ok: false, key: 'toast.coupon.used' };
    if (coupon.needSet && !cartHasSet()) return { ok: false, key: 'toast.coupon.set', params: { code: coupon.code } };
    return { ok: true };
  }

  function calcTotals() {
    const sub = cartSubtotal();
    let discount = 0;
    let ship = 0;

    if (sub > 0) ship = sub >= FREE_FROM ? 0 : SHIPPING;

    if (state.coupon && COUPONS[state.coupon]) {
      const c = COUPONS[state.coupon];
      if (validateCoupon(c, sub).ok) {
        if (c.type === 'percent') discount = Math.round(sub * c.value / 100);
        if (c.type === 'shipping') ship = 0;
      }
    }

    const total = Math.max(0, sub - discount) + ship;
    return { sub, discount, ship, total, freeShip: sub >= FREE_FROM };
  }

  function animateMoney(node, value) {
    if (!node) return;
    const from = Number(node.dataset.v || 0);
    node.dataset.v = String(value);
    if (reduced || from === value) { node.textContent = money(value); return; }

    const start = performance.now();
    const dur = 340;
    const tick = now => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      node.textContent = money(Math.round(from + (value - from) * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function addToCart(id, qty, sourceEl) {
    if (!dishById(id)) return;
    state.cart[id] = Math.min(99, (state.cart[id] || 0) + (qty || 1));
    LS.set('sr_cart', state.cart);
    renderCart({ bump: true });
    if (sourceEl) flyToCart(sourceEl, id);
    toast(t('toast.added', { name: dishById(id).name[state.lang] }), 'ok');
  }

  function setQty(id, next) {
    if (!state.cart[id]) return;
    if (next <= 0) delete state.cart[id];
    else state.cart[id] = Math.min(99, next);
    LS.set('sr_cart', state.cart);
    renderCart({ bump: false });
  }

  function renderCart(opts) {
    const options = opts || {};
    const ids = Object.keys(state.cart);

    if (!ids.length) {
      el.items.innerHTML = `<li class="cart-empty">
        <span class="big" aria-hidden="true">🍣</span>
        <b>${t('cart.empty')}</b>
        <small>${t('cart.emptyHint')}</small>
      </li>`;
    } else {
      el.items.innerHTML = ids.map(id => {
        const d = dishById(id);
        if (!d) return '';
        return `<li class="item" data-id="${id}">
          <span class="thumb" style="--c:${d.color}" aria-hidden="true">${d.emoji}
            <img src="${d.img}" alt="" loading="lazy"></span>
          <span class="n">
            <b>${d.name[state.lang]}</b>
            <small>${money(d.price)}</small>
          </span>
          <span class="qty">
            <button data-dec="${id}" aria-label="−">−</button>
            <span>${state.cart[id]}</span>
            <button data-inc="${id}" aria-label="+">+</button>
          </span>
        </li>`;
      }).join('');
    }

    /* Drop a coupon that no longer fits the cart */
    if (state.coupon && COUPONS[state.coupon]) {
      if (!validateCoupon(COUPONS[state.coupon], cartSubtotal()).ok) {
        state.coupon = null;
        LS.del('sr_coupon');
        renderTickets();
      }
    }

    const totals = calcTotals();
    animateMoney(el.sub, totals.sub);
    animateMoney(el.disc, totals.discount);
    animateMoney(el.total, totals.total);
    el.discRow.hidden = totals.discount <= 0;
    el.ship.dataset.v = String(totals.ship);
    el.ship.textContent = totals.ship === 0 && totals.sub > 0 ? t('cart.free') : money(totals.ship);

    const count = cartCount();
    el.badge.textContent = count > 0 ? count : '';
    el.badge.dataset.n = String(count);
    if (options.bump && count > 0) {
      el.badge.classList.remove('bump');
      void el.badge.offsetWidth;
      el.badge.classList.add('bump');
    }

    renderPromoState();
    updateFreeHint();

    const checkoutBtn = $('#checkoutBtn');
    if (checkoutBtn) checkoutBtn.disabled = count === 0;
  }

  function updateFreeHint() {
    if (!el.freeHint) return;
    const sub = cartSubtotal();
    if (sub > 0 && sub < FREE_FROM && !(state.coupon === 'FREESHIP')) {
      el.freeHint.textContent = t('cart.freeHint', { x: money(FREE_FROM - sub) });
    } else {
      el.freeHint.textContent = '';
    }
  }

  function renderPromoState() {
    const coupon = state.coupon ? COUPONS[state.coupon] : null;
    if (coupon) {
      el.promoOn.hidden = false;
      el.promoOn.innerHTML = `<span><b>${coupon.code}</b> · ${t('coupon.' + coupon.code + '.title')}</span>
        <button type="button" data-remove-coupon>${t('cart.promo.remove')}</button>`;
    } else {
      el.promoOn.hidden = true;
      el.promoOn.innerHTML = '';
    }
  }

  function applyCoupon(code) {
    const clean = String(code || '').trim().toUpperCase();
    if (!clean) { toast(t('toast.coupon.empty'), 'err'); return false; }
    const coupon = COUPONS[clean];
    if (!coupon) { toast(t('toast.coupon.bad'), 'err'); return false; }

    const check = validateCoupon(coupon, cartSubtotal());
    if (!check.ok) { toast(t(check.key, check.params), 'err'); return false; }

    state.coupon = coupon.code;
    LS.set('sr_coupon', coupon.code);
    el.promoInput.value = '';
    renderCart();
    renderTickets();
    toast(t('toast.coupon.on', { code: coupon.code }), 'ok');
    return true;
  }

  function removeCoupon() {
    state.coupon = null;
    LS.del('sr_coupon');
    renderCart();
    renderTickets();
    toast(t('toast.coupon.off'));
  }

  /* ==========================================================
     9. COUPON TICKETS
     ========================================================== */

  function renderTickets() {
    el.tickets.innerHTML = Object.keys(COUPONS).map(code => {
      const c = COUPONS[code];
      const active = state.coupon === code;
      const value = c.type === 'shipping' ? '🚚' : '−' + c.value + '%';
      const conds = [];
      if (c.min) conds.push(t('coupons.min', { x: money(c.min) }));
      if (c.auth) conds.push(t('coupons.auth'));
      if (c.first) conds.push(t('coupons.first'));
      if (c.needSet) conds.push(t('coupons.set'));

      return `<article class="ticket" data-active="${active}">
        <div class="cut"><b>${value}</b><small>${c.code}</small></div>
        <div class="body">
          <b>${t('coupon.' + code + '.title')}</b>
          <p>${t('coupon.' + code + '.desc')}</p>
          <div class="conds">${conds.map(x => `<span class="cond">${x}</span>`).join('')}</div>
        </div>
        <button class="btn ghost apply" data-coupon="${code}" ${active ? 'disabled' : ''}>
          ${active ? t('coupons.applied') : t('coupons.apply')}
        </button>
      </article>`;
    }).join('');
  }

  /* ==========================================================
     10. FAVOURITES
     ========================================================== */

  function toggleFav(id) {
    const i = state.fav.indexOf(id);
    if (i >= 0) {
      state.fav.splice(i, 1);
      toast(t('toast.fav.off'));
    } else {
      state.fav.push(id);
      toast(t('toast.fav.on'), 'ok');
    }
    LS.set('sr_fav', state.fav);
    $$('.fav[data-fav]').forEach(btn => {
      if (btn.dataset.fav === id) btn.setAttribute('aria-pressed', String(i < 0));
    });
    if (state.filters.fav) renderMenu(false);
  }

  /* ==========================================================
     11. AUTH (demo)
     ========================================================== */

  function initials(name) {
    return String(name || 'S').trim().charAt(0).toUpperCase() || 'S';
  }

  function setAuthMode(mode, silent) {
    state.authMode = mode === 'login' ? 'login' : 'register';
    const isLogin = state.authMode === 'login';

    $$('#authModal .tabs [data-tab]').forEach(btn => {
      const on = btn.dataset.tab === state.authMode;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-selected', String(on));
    });

    const nameField = $('#authForm [data-field="name"]');
    if (nameField) nameField.hidden = isLogin;

    const lbl = $('#authSubmit .lbl');
    if (lbl) lbl.textContent = t(isLogin ? 'auth.submit.login' : 'auth.submit.register');

    const pass = $('#aPass');
    if (pass) pass.autocomplete = isLogin ? 'current-password' : 'new-password';

    const hint = $('#authHint');
    if (hint) {
      hint.hidden = !(isLogin && state.account);
      hint.textContent = t('auth.switch');
    }

    if (!silent) clearAuthErrors();
  }

  function clearAuthErrors() {
    $$('#authForm .field').forEach(f => {
      f.classList.remove('invalid');
      const err = $('.err', f);
      if (err) err.textContent = '';
    });
  }

  function setFieldError(field, key) {
    if (!field) return;
    field.classList.add('invalid');
    const err = $('.err', field);
    if (err) err.textContent = t(key);
  }

  function openAuth(mode) {
    setAuthMode(mode || 'register');
    clearAuthErrors();
    const form = $('#authForm');
    if (form) form.reset();
    const pass = $('#aPass');
    if (pass) { pass.type = 'password'; $('#passToggle').setAttribute('aria-pressed', 'false'); }
    openModal('authModal', '#aName');
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

  function handleAuthSubmit(e) {
    e.preventDefault();
    if (e.currentTarget.dataset.busy === '1') return;

    clearAuthErrors();
    const isLogin = state.authMode === 'login';
    const name = $('#aName').value.trim();
    const email = $('#aEmail').value.trim().toLowerCase();
    const pass = $('#aPass').value;

    let ok = true;
    if (!isLogin && name.replace(/\s+/g, '').length < 2) {
      setFieldError($('#aName').closest('.field'), 'auth.err.name');
      ok = false;
    }
    if (!emailRe.test(email)) {
      setFieldError($('#aEmail').closest('.field'), 'auth.err.email');
      ok = false;
    }
    if (pass.length < 6) {
      setFieldError($('#aPass').closest('.field'), 'auth.err.password');
      ok = false;
    }
    if (!ok) return;

    if (isLogin && (!state.account || state.account.email !== email)) {
      setFieldError($('#aEmail').closest('.field'), 'auth.err.nouser');
      return;
    }

    /* Fake network: buttons show a spinner for a moment */
    const btn = $('#authSubmit');
    const form = e.currentTarget;
    btn.classList.add('loading');
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    $('.lbl', btn).textContent = t('auth.loading');
    form.dataset.busy = '1';

    setTimeout(() => {
      if (isLogin) {
        state.user = state.account;
      } else {
        /* Password is checked above and never stored */
        state.account = { name, email };
        state.user = { name, email };
        LS.set('sr_account', state.account);
      }
      LS.set('sr_user', state.user);

      btn.classList.remove('loading');
      btn.disabled = false;
      btn.removeAttribute('aria-busy');
      form.dataset.busy = '0';
      setAuthMode(state.authMode, true);

      closeModal(el.authModal);
      updateAuthUI();
      fillCheckoutDefaults();
      toast(t(isLogin ? 'auth.success.login' : 'auth.success.register', {
        name: state.user.name || state.user.email.split('@')[0]
      }), 'ok');
    }, 900);
  }

  function updateAuthUI() {
    const logged = !!state.user;
    const authBtn = $('#authBtn');
    const account = $('#account');
    if (!authBtn || !account) return;

    authBtn.hidden = logged;
    account.hidden = !logged;

    if (logged) {
      const initial = initials(state.user.name || state.user.email);
      $('#avatarInitial').textContent = initial;
      $('#menuName').textContent = state.user.name || t('account.guest');
      $('#menuEmail').textContent = state.user.email;
    }
  }

  function logout() {
    state.user = null;
    LS.del('sr_user');
    if (state.coupon && COUPONS[state.coupon] && COUPONS[state.coupon].auth) {
      state.coupon = null;
      LS.del('sr_coupon');
    }
    closeMenus();
    updateAuthUI();
    renderCart();
    renderTickets();
    if (el.accModal.classList.contains('open')) closeModal(el.accModal);
    toast(t('account.loggedOut'));
  }

  function fillAccount() {
    if (!state.user) return;
    $('#accAvatar').textContent = initials(state.user.name || state.user.email);
    $('#accName').textContent = state.user.name || t('account.guest');
    $('#accEmail').textContent = state.user.email;

    const list = $('#ordersList');
    if (!state.orders.length) {
      list.innerHTML = `<li><span>${t('account.empty')}</span></li>`;
      return;
    }
    list.innerHTML = state.orders.map(o => `<li>
      <span>${t('account.order', { n: o.n, date: formatDate(o.date) })}</span>
      <b>${money(o.total)}</b>
    </li>`).join('');
  }

  function formatDate(iso) {
    try {
      return new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'short' }).format(new Date(iso));
    } catch (e) { return iso; }
  }

  /* ==========================================================
     12. MODALS
     ========================================================== */

  let lastFocus = null;

  function openModal(id, focusSel) {
    const modal = document.getElementById(id);
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const target = focusSel ? $(focusSel, modal) : $('button, input, [href]', modal);
    if (target) setTimeout(() => target.focus({ preventScroll: true }), 60);
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal.open')) document.body.style.overflow = '';
    if (modal === el.ckModal) resetCheckout();
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
  }

  function closeTopModal() {
    const open = $$('.modal.open').pop();
    if (open) { closeModal(open); return true; }
    return false;
  }

  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    const modal = $('.modal.open');
    if (!modal) return;
    const items = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modal)
      .filter(n => !n.disabled && n.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }

  /* ==========================================================
     13. QUICK VIEW
     ========================================================== */

  function openQuickView(id) {
    state.quickId = id;
    state.quickQty = 1;
    fillQuickView(id);
    openModal('dishModal');
  }

  function fillQuickView(id) {
    const d = dishById(id);
    if (!d) return;
    const name = d.name[state.lang];

    const hero = $('#dishHero');
    hero.style.setProperty('--c', d.color);
    hero.innerHTML = `<span aria-hidden="true">${d.emoji}</span>
      <img src="${d.img}" alt="${name}" loading="lazy">`;
    const img = $('img', hero);
    if (img) img.addEventListener('error', () => img.remove(), { once: true });

    $('#dishBadges').innerHTML = badgeHTML(d);
    $('#dishTitle').textContent = name;
    $('#dishMeta').textContent = `${t('cats.' + d.cat)} · ${d.weight} ${t('unit.g')}`;
    $('#dishDesc').textContent = d.desc[state.lang];
    $('#dishIng').innerHTML = d.ing[state.lang].map(x => `<li>${x}</li>`).join('');
    $('#dishQty').textContent = String(state.quickQty);
    $('#dishAdd').textContent = `${t('quick.add')} · ${money(d.price * state.quickQty)}`;
    $('#dishAdd').dataset.id = id;
  }

  function changeQuickQty(delta) {
    state.quickQty = Math.max(1, Math.min(20, state.quickQty + delta));
    const d = dishById(state.quickId);
    if (!d) return;
    $('#dishQty').textContent = String(state.quickQty);
    $('#dishAdd').textContent = `${t('quick.add')} · ${money(d.price * state.quickQty)}`;
  }

  /* ==========================================================
     14. CART DRAWER
     ========================================================== */

  function openCart() {
    if (window.innerWidth >= 1000) {
      el.cart.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    el.cart.classList.add('open');
    el.scrim.hidden = false;
    document.body.style.overflow = 'hidden';
    $('#cartBtn').setAttribute('aria-expanded', 'true');
    const close = $('#cartClose');
    if (close) close.focus({ preventScroll: true });
  }

  function closeCart() {
    el.cart.classList.remove('open');
    el.scrim.hidden = true;
    if (!document.querySelector('.modal.open')) document.body.style.overflow = '';
    $('#cartBtn').setAttribute('aria-expanded', 'false');
  }

  /* ==========================================================
     15. FLYING DISH ANIMATION
     ========================================================== */

  function flyToCart(sourceEl, id) {
    if (reduced) return;
    const d = dishById(id);
    if (!d) return;

    const card = sourceEl.closest('.dish') || sourceEl;
    const rect = card.getBoundingClientRect();
    const target = $('#cartBtn').getBoundingClientRect();
    if (!rect.width || !target.width) return;

    const size = 64;
    const node = document.createElement('span');
    node.className = 'fly';
    node.textContent = d.emoji;
    /* Photo as CSS background: if the file is missing, the emoji stays visible */
    node.style.cssText = [
      'width:' + size + 'px',
      'height:' + size + 'px',
      'display:grid',
      'place-items:center',
      'font-size:32px',
      'left:' + (rect.left + rect.width / 2 - size / 2) + 'px',
      'top:' + (rect.top + rect.height / 2 - size / 2) + 'px',
      'background-color:' + d.color,
      'background-image:url("' + d.img + '")',
      'background-size:cover',
      'background-position:center',
      'box-shadow:0 10px 24px rgba(0,0,0,.3)'
    ].join(';') + ';';
    document.body.appendChild(node);

    const dx = target.left + target.width / 2 - (rect.left + rect.width / 2);
    const dy = target.top + target.height / 2 - (rect.top + rect.height / 2);

    const anim = node.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx}px,${dy}px) scale(.15)`, opacity: .3 }
    ], { duration: 620, easing: 'cubic-bezier(.4,0,.2,1)' });
    anim.onfinish = () => node.remove();
    anim.oncancel = () => node.remove();
  }

  /* ==========================================================
     16. CHECKOUT (demo)
     ========================================================== */

  function fillCheckoutDefaults() {
    const nameInput = $('#ckName');
    const addr = $('#ckAddr');
    if (nameInput && state.user && !nameInput.value) nameInput.value = state.user.name || '';
    if (addr && state.user && state.user.address && !addr.value) addr.value = state.user.address;
  }

  function openCheckout() {
    if (!cartCount()) { toast(t('checkout.empty'), 'err'); return; }
    closeCart();
    resetCheckout();
    fillCheckoutDefaults();
    openModal('checkoutModal', '#ckName');
  }

  function resetCheckout() {
    state.checkout.step = 1;
    $$('#checkoutModal .step').forEach(s => { s.hidden = s.dataset.step !== '1'; });
    $$('#ckSteps li').forEach((li, i) => {
      li.classList.toggle('on', i === 0);
      li.classList.remove('done');
    });
    $('#orderFoot').hidden = false;
    $('#ckBack').hidden = true;
    setCheckoutLabels();
    clearOrderErrors();
  }

  function setCheckoutLabels() {
    const next = $('#ckNext');
    if (!next) return;
    next.textContent = state.checkout.step === 3 ? t('checkout.place') : t('checkout.next');
    $('#ckBack').textContent = t('checkout.back');
  }

  function clearOrderErrors() {
    $$('#checkoutModal .field').forEach(f => {
      f.classList.remove('invalid');
      const err = $('.err', f);
      if (err) err.textContent = '';
    });
  }

  function stepTo(step) {
    state.checkout.step = step;
    $$('#checkoutModal .step').forEach(s => { s.hidden = Number(s.dataset.step) !== step; });
    $$('#ckSteps li').forEach((li, i) => {
      li.classList.toggle('on', i + 1 === step);
      li.classList.toggle('done', i + 1 < step);
    });
    $('#ckBack').hidden = step <= 1;
    setCheckoutLabels();

    if (step === 3) fillReview();
  }

  function validateStep1() {
    clearOrderErrors();
    let ok = true;
    const checks = [
      ['#ckName', v => v.length >= 2],
      ['#ckPhone', v => v.replace(/\D/g, '').length >= 7],
      ['#ckAddr', v => v.length >= 6]
    ];
    checks.forEach(([sel, test]) => {
      const input = $(sel);
      if (!test(input.value.trim())) {
        const field = input.closest('.field');
        field.classList.add('invalid');
        const err = $('.err', field);
        if (err) err.textContent = t('checkout.required');
        ok = false;
      }
    });
    return ok;
  }

  function cardBrand(number) {
    const first = number.replace(/\D/g, '').charAt(0);
    if (first === '4') return 'VISA';
    if (first === '5' || first === '2') return 'MASTERCARD';
    return 'CARD';
  }

  function validateCard() {
    let ok = true;
    const number = $('#ccNumInput').value.replace(/\D/g, '');
    const holder = $('#ccNameInput').value.trim();
    const exp = $('#ccExpInput').value;
    const cvv = $('#ccCvvInput').value;

    if (number.length !== 16) { markCard('#ccNumInput', 'checkout.card.errNumber'); ok = false; }
    if (holder.length < 3) { markCard('#ccNameInput', 'checkout.card.errHolder'); ok = false; }

    let expOk = false;
    const m = /^(\d{2})\/(\d{2})$/.exec(exp);
    if (m) {
      const month = Number(m[1]);
      const year = 2000 + Number(m[2]);
      const now = new Date();
      expOk = month >= 1 && month <= 12 &&
        (year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1));
    }
    if (!expOk) { markCard('#ccExpInput', 'checkout.card.errExpiry'); ok = false; }
    if (!/^\d{3}$/.test(cvv)) { markCard('#ccCvvInput', 'checkout.card.errCvv'); ok = false; }

    return ok;
  }

  function markCard(sel, key) {
    const input = $(sel);
    const field = input.closest('.field');
    field.classList.add('invalid');
    const err = $('.err', field);
    if (err) err.textContent = t(key);
  }

  function selectedMethod() {
    const checked = $('#payGrid input[name="pay"]:checked');
    return checked ? checked.value : 'card';
  }

  /* Escape user-typed text before it goes into innerHTML */
  function esc(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
  }

  function fillReview() {
    const totals = calcTotals();
    const name = esc($('#ckName').value.trim());
    const phone = esc($('#ckPhone').value.trim());
    const addr = esc($('#ckAddr').value.trim());
    const note = esc($('#ckNote').value.trim());
    const method = selectedMethod();
    const payLabel = t('checkout.pay.' + method);

    const items = Object.keys(state.cart).map(id => {
      const d = dishById(id);
      return `<li><span>${d.name[state.lang]} × ${state.cart[id]}</span><span>${money(d.price * state.cart[id])}</span></li>`;
    }).join('');

    const couponLine = state.coupon
      ? `<div class="line"><span>${t('cart.discount')} · ${state.coupon}</span><b>−${money(totals.discount)}</b></div>`
      : '';

    $('#reviewOrder').innerHTML = `
      <div class="line"><span>${t('checkout.deliverTo')}</span><b>${addr}${note ? '<br>' + note : ''}</b></div>
      <div class="line"><span>${t('checkout.name')} / ${t('checkout.phone')}</span><b>${name}<br>${phone}</b></div>
      <div class="line"><span>${t('checkout.payWith')}</span><b>${payLabel}</b></div>
      <ul>${items}</ul>
      ${couponLine}
      <div class="line"><span>${t('cart.delivery')}</span><b>${totals.ship === 0 ? t('cart.free') : money(totals.ship)}</b></div>
      <div class="line tot"><span>${t('cart.total')}</span><b>${money(totals.total)}</b></div>
      <p class="note">${t('checkout.arrives')}</p>`;
  }

  function placeOrder() {
    const btn = $('#ckNext');
    if (btn.dataset.busy === '1') return;
    btn.dataset.busy = '1';
    btn.classList.add('loading');
    btn.disabled = true;
    btn.textContent = t('checkout.paying');

    setTimeout(() => {
      const totals = calcTotals();
      const number = 'SR-' + String(Date.now()).slice(-6);
      const order = { n: number.slice(3), date: new Date().toISOString(), total: totals.total };
      state.orders.unshift(order);
      state.orders = state.orders.slice(0, 20);
      LS.set('sr_orders', state.orders);

      btn.dataset.busy = '0';
      btn.classList.remove('loading');
      btn.disabled = false;

      /* clear cart + coupon */
      state.cart = {};
      state.coupon = null;
      LS.del('sr_cart');
      LS.del('sr_coupon');

      /* success screen */
      state.checkout.step = 4;
      $$('#checkoutModal .step').forEach(s => { s.hidden = s.dataset.step !== '4'; });
      $$('#ckSteps li').forEach(li => { li.classList.remove('on'); li.classList.add('done'); });
      $('#orderFoot').hidden = true;
      $('#orderNum').textContent = t('success.order', { n: number.slice(3) });

      renderCart();
      renderTickets();
      toast(t('toast.order.ok'), 'ok');
    }, 1100);
  }

  /* ==========================================================
     17. TOASTS
     ========================================================== */

  function toast(message, type) {
    if (!message) return;
    const node = document.createElement('div');
    node.className = 'toast' + (type ? ' ' + type : '');
    node.textContent = message;
    el.toasts.appendChild(node);
    while (el.toasts.children.length > 3) el.toasts.firstChild.remove();
    setTimeout(() => {
      node.classList.add('out');
      setTimeout(() => node.remove(), 260);
    }, 2400);
  }

  /* ==========================================================
     18. MENUS / DROPDOWNS
     ========================================================== */

  function closeMenus() {
    $$('.menu.open').forEach(m => m.classList.remove('open'));
    $$('[aria-haspopup]').forEach(b => b.setAttribute('aria-expanded', 'false'));
  }

  function toggleMenu(btnSel, menuSel) {
    const btn = $(btnSel);
    const menu = $(menuSel);
    if (!btn || !menu) return;
    const willOpen = !menu.classList.contains('open');
    closeMenus();
    if (willOpen) {
      menu.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      const first = $('button', menu);
      if (first) first.focus({ preventScroll: true });
    }
  }

  /* ==========================================================
     19. EVENTS
     ========================================================== */

  function bindEvents() {
    watchImages(el.grid);
    watchImages(el.items);

    /* --- theme / lang / account --- */
    $('#themeBtn').addEventListener('click', toggleTheme);

    $('#langBtn').addEventListener('click', () => toggleMenu('#langBtn', '#langMenu'));
    el.langMenu.addEventListener('click', e => {
      const btn = e.target.closest('[data-lang]');
      if (!btn) return;
      closeMenus();
      if (btn.dataset.lang !== state.lang) setLang(btn.dataset.lang);
    });

    $('#authBtn').addEventListener('click', () => openAuth('register'));

    $('#avatarBtn').addEventListener('click', () => toggleMenu('#avatarBtn', '#accMenu'));
    $('#accMenu').addEventListener('click', e => {
      const btn = e.target.closest('[data-acc]');
      if (!btn) return;
      closeMenus();
      if (btn.dataset.acc === 'logout') { logout(); return; }
      fillAccount();
      openModal('accountModal', '#accLogout');
    });

    $('#accLogout').addEventListener('click', logout);
    $('#successDone').addEventListener('click', () => closeModal(el.ckModal));

    /* --- search / sort / filters / categories --- */
    let searchTimer = 0;
    $('#q').addEventListener('input', e => {
      clearTimeout(searchTimer);
      const value = e.target.value;
      searchTimer = setTimeout(() => {
        state.q = value;
        renderMenu(false);
      }, 160);
    });

    $('#sort').addEventListener('change', e => {
      state.sort = e.target.value;
      renderMenu(false);
    });

    $('#filters').addEventListener('click', e => {
      const chip = e.target.closest('[data-filter]');
      if (!chip) return;
      const key = chip.dataset.filter;
      state.filters[key] = !state.filters[key];
      chip.setAttribute('aria-pressed', String(state.filters[key]));
      renderMenu(false);
    });

    el.cats.addEventListener('click', e => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.cat = btn.dataset.cat;
      renderCats();
      renderMenu(true);
      const menu = $('#menu');
      window.scrollTo({ top: menu.offsetTop - 70, behavior: reduced ? 'auto' : 'smooth' });
    });

    /* --- catalog actions (delegated) --- */
    el.grid.addEventListener('click', e => {
      const addBtn = e.target.closest('[data-add]');
      if (addBtn) { addToCart(addBtn.dataset.add, 1, addBtn); return; }

      const favBtn = e.target.closest('[data-fav]');
      if (favBtn) { toggleFav(favBtn.dataset.fav); return; }

      const openBtn = e.target.closest('[data-open]');
      if (openBtn) openQuickView(openBtn.dataset.open);
    });

    /* --- quick view --- */
    $('#dishBadges').addEventListener('click', () => {});
    $$('#dishModal [data-q]').forEach(btn => {
      btn.addEventListener('click', () => changeQuickQty(Number(btn.dataset.q)));
    });
    $('#dishAdd').addEventListener('click', e => {
      const id = e.currentTarget.dataset.id;
      addToCart(id, state.quickQty, null);
      closeModal(el.dishModal);
    });

    /* --- cart --- */
    $('#cartBtn').addEventListener('click', openCart);
    $('#cartClose').addEventListener('click', closeCart);
    el.scrim.addEventListener('click', closeCart);
    $('#checkoutBtn').addEventListener('click', openCheckout);

    el.items.addEventListener('click', e => {
      const inc = e.target.closest('[data-inc]');
      const dec = e.target.closest('[data-dec]');
      if (inc) setQty(inc.dataset.inc, (state.cart[inc.dataset.inc] || 0) + 1);
      if (dec) setQty(dec.dataset.dec, (state.cart[dec.dataset.dec] || 0) - 1);
    });

    $('#promoApply').addEventListener('click', () => applyCoupon(el.promoInput.value));
    el.promoInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); applyCoupon(el.promoInput.value); }
    });
    el.promoOn.addEventListener('click', e => {
      if (e.target.closest('[data-remove-coupon]')) removeCoupon();
    });

    /* --- coupons section --- */
    el.tickets.addEventListener('click', e => {
      const btn = e.target.closest('[data-coupon]');
      if (!btn) return;
      if (applyCoupon(btn.dataset.coupon)) {
        if (window.innerWidth < 1000) {
          /* show the result right away */
          el.cart.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }
      }
    });

    /* --- auth --- */
    $$('#authModal .tabs [data-tab]').forEach(btn => {
      btn.addEventListener('click', () => setAuthMode(btn.dataset.tab));
    });
    $('#authForm').addEventListener('submit', handleAuthSubmit);
    $('#authForm').addEventListener('input', e => {
      const field = e.target.closest('.field');
      if (field) {
        field.classList.remove('invalid');
        const err = $('.err', field);
        if (err) err.textContent = '';
      }
    });
    $('#passToggle').addEventListener('click', e => {
      const pass = $('#aPass');
      const show = pass.type === 'password';
      pass.type = show ? 'text' : 'password';
      e.currentTarget.setAttribute('aria-pressed', String(show));
      e.currentTarget.setAttribute('aria-label', t(show ? 'auth.hide' : 'auth.show'));
      pass.focus();
    });

    /* --- checkout --- */
    $('#ckNext').addEventListener('click', () => {
      const step = state.checkout.step;
      if (step === 1) {
        if (!validateStep1()) return;
        stepTo(2);
      } else if (step === 2) {
        clearOrderErrors();
        if (selectedMethod() === 'card' && !validateCard()) return;
        stepTo(3);
      } else if (step === 3) {
        placeOrder();
      }
    });
    $('#ckBack').addEventListener('click', () => {
      if (state.checkout.step > 1) stepTo(state.checkout.step - 1);
    });

    $('#payGrid').addEventListener('change', () => {
      state.checkout.method = selectedMethod();
      const area = $('#cardArea');
      area.hidden = state.checkout.method !== 'card';
    });
    $('#payGrid').addEventListener('click', e => {
      const label = e.target.closest('.pay');
      if (label) {
        const input = $('input', label);
        if (input) input.checked = true;
        state.checkout.method = selectedMethod();
        $('#cardArea').hidden = state.checkout.method !== 'card';
      }
    });

    bindCardFormatting();

    /* --- modal close / focus / esc --- */
    document.addEventListener('click', e => {
      const closer = e.target.closest('[data-close]');
      if (closer) { closeModal(closer.closest('.modal')); return; }
      const modal = e.target.classList && e.target.classList.contains('modal') ? e.target : null;
      if (modal) closeModal(modal);

      if (!e.target.closest('.drop')) closeMenus();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (closeTopModal()) return;
        if (el.cart.classList.contains('open')) { closeCart(); return; }
        closeMenus();
      }
      if (e.key === 'Tab') trapFocus(e);
    });

    /* --- scroll: parallax, back to top --- */
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (!reduced) el.hero.style.setProperty('--par', (y * -0.06).toFixed(1) + 'px');
        el.toTop.classList.toggle('show', y > 700);
        ticking = false;
      });
    }, { passive: true });

    el.toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });

    /* --- resize: keep panels sane --- */
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1000) {
        if (el.cart.classList.contains('open')) {
          el.cart.classList.remove('open');
          el.scrim.hidden = true;
          document.body.style.overflow = '';
        }
      }
    });
  }

  function bindCardFormatting() {
    const num = $('#ccNumInput');
    const name = $('#ccNameInput');
    const exp = $('#ccExpInput');
    const cvv = $('#ccCvvInput');
    if (!num) return;

    /* Card data is only used to paint the demo card. Never stored or logged. */
    num.addEventListener('input', () => {
      const digits = num.value.replace(/\D/g, '').slice(0, 16);
      num.value = digits.replace(/(.{4})/g, '$1 ').trim();
      $('#ccNum').textContent = prettyCard(digits);
      $('#ccBrand').textContent = cardBrand(digits);
    });

    name.addEventListener('input', () => {
      $('#ccName').textContent = name.value.trim().toUpperCase() || 'YOUR NAME';
    });

    exp.addEventListener('input', () => {
      let digits = exp.value.replace(/\D/g, '').slice(0, 4);
      if (digits.length >= 3) digits = digits.slice(0, 2) + '/' + digits.slice(2);
      exp.value = digits;
      $('#ccExp').textContent = digits.length === 5 ? digits : 'MM/YY';
    });

    cvv.addEventListener('input', () => {
      cvv.value = cvv.value.replace(/\D/g, '').slice(0, 3);
      const ccCvv = $('#ccCvv');
      if (ccCvv) ccCvv.textContent = cvv.value || '•••';
    });
  }

  function prettyCard(digits) {
    const groups = [];
    for (let i = 0; i < 4; i++) {
      groups.push(digits.slice(i * 4, i * 4 + 4).padEnd(4, '•'));
    }
    return groups.join(' ');
  }

  /* ==========================================================
     20. START
     ========================================================== */

  try {
    init();
  } catch (err) {
    /* Keep the page usable even if something small fails */
    console.error('Sakura Roll init failed:', err);
  }
})();
