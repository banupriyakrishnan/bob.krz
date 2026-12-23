/* All project content lives here. work.html and project.html render from it.
   To add a project: copy an entry, change the slug, and add artwork to ART below. */
window.PROJECTS = [
  /* Business websites: image and video live in assets/projects/<slug>.jpg and .mp4 */
  { slug: 'reva', title: 'Reva Jewellery', category: 'business', type: 'Jewelry store', video: true, tech: [],
    summary: 'An elegant online showroom for gold, diamond, bridal and baby jewelry, with collections to browse and one-tap chat.' },
  { slug: 'brown', title: 'Brown Boy Ice Cream', category: 'business', type: 'Ice cream brand', video: true, tech: [],
    summary: 'An interactive menu of 50 flavors. Swipe between tubs, choose a size, and see how each one is made.' },
  { slug: 'biren', title: 'BK Coffee', category: 'business', type: 'Coffee roaster', video: true, tech: [],
    summary: 'A warm storefront for freshly roasted beans and filter coffee, delivered across Chennai.' },
  { slug: 'arooran', title: 'Arooran Bakery', category: 'business', type: 'Bakery', video: true, tech: [],
    summary: 'Cakes, pastries and custom orders for a Thiruvarur bakery, with a menu, cart and WhatsApp ordering.' },
  { slug: 'upgrade', title: 'Raise Eagle Interiors', category: 'business', type: 'Interior design', video: true, tech: [],
    summary: 'Modular kitchens and wardrobes for Chennai homes, with a portfolio, a clear process and quick quotes.' },
  { slug: 'aaral', title: 'Aaral Mobiles', category: 'business', type: 'Mobile shop', video: true, tech: [],
    summary: 'Phone deals, accessories and same-day repair for a Tiruvarur store, with inquiries in one tap.' },

  /* Applications */
  {
    slug: 'cake',
    title: 'Online Cake Shop',
    category: 'web',
    type: 'Full-Stack E-Commerce',
    summary: 'A bakery web app where customers browse cakes by occasion, customize flavours, manage a cart and submit orders.',
    overview: 'A complete e-commerce bakery portal with custom cake ordering, real-time product browsing, interactive cart updates and structured backend order handling.',
    tech: ['Python', 'Flask', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Product catalog by category: birthday, wedding and custom pastries',
      'Shopping cart with real-time price calculation and quantity controls',
      'Relational MySQL schema for customer orders, menu items and payment status',
      'Flask RESTful routes managing checkout and server responses',
      'Mobile-first responsive design in clean CSS3 and vanilla JS'
    ],
    architecture: 'Model-View-Controller architecture: Python Flask endpoints connected to MySQL tables, with asynchronous DOM updates on the frontend.',
    flow: [['Browser', 'Catalog, cart, checkout'], ['Flask', 'Routes and order logic'], ['MySQL', 'Orders, menu, payments']],
    facts: [['6', 'Technologies used'], ['3', 'Cake categories'], ['3', 'Kinds of data stored'], ['MVC', 'Architecture']]
  },
  {
    slug: 'cart',
    title: 'Shopping Cart System',
    category: 'python',
    type: 'Python OOP Backend',
    summary: 'An object-oriented retail backend: inventory control, catalogs, cart calculations, coupons and itemized receipts.',
    overview: 'A modular, object-oriented commerce engine in Python that simulates inventory transactions, multi-item carts, promotional discounts and formatted invoicing.',
    tech: ['Python 3', 'OOP', 'Data Structures'],
    features: [
      'Product, Customer, ShoppingCart and Order classes',
      'Inventory deduction with stock threshold validation',
      'Coupon engine with percentage and flat-rate discounts',
      'Automated GST calculation and an invoice generator for terminal or file',
      'Exception handling for negative values and out-of-stock items'
    ],
    architecture: 'Clean Python OOP with separation of concerns: domain model classes, an in-memory catalog dictionary and transactional cart functions.',
    flow: [['Catalog', 'In-memory product dictionary'], ['ShoppingCart', 'Stock, coupons, tax'], ['Order', 'Itemized invoice']],
    facts: [['4', 'Core classes'], ['2', 'Discount types'], ['2', 'Invoice outputs'], ['OOP', 'Design approach']]
  },
  {
    slug: 'notes',
    title: 'Note Keeper Application',
    category: 'web',
    type: 'Productivity Web App',
    summary: 'A personal notes tool for creating, pinning, categorizing and deleting notes, with instant search and saved state.',
    overview: 'A lightweight productivity tool for creating, editing, categorizing and managing quick notes, with persistent browser storage and instant search.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Web Storage'],
    features: [
      'Real-time note creation, editing and deletion',
      'Color-coded categories for personal, work and study notes',
      'Instant keyword filtering',
      'LocalStorage persistence across sessions',
      'Keyboard shortcuts for quick note creation'
    ],
    architecture: 'Modular JavaScript using DOM manipulation, event delegation and the Web Storage API for state persistence.',
    flow: [['Input', 'Delegated DOM events'], ['Notes', 'Create, edit, filter'], ['LocalStorage', 'Kept across sessions']],
    facts: [['4', 'Technologies used'], ['3', 'Note categories'], ['5', 'Key features'], ['CRUD', 'Operations']],
    demo: 'notes'
  },
  {
    slug: 'validation',
    title: 'Form Validation App',
    category: 'web',
    type: 'Web Security & UX',
    summary: 'A client-side validation engine with live regex checks, a password strength meter and accessible error messages.',
    overview: 'An accessible, interactive validation module with strict client-side verification, regex pattern matching and live password strength indicators.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Regex'],
    features: [
      'Real-time email format validation',
      'Password strength meter: upper and lower case, numbers, special characters and length',
      'Phone number sanitizing and format checks',
      'Instant inline feedback without page reloads',
      'ARIA error descriptions for screen readers'
    ],
    architecture: 'Event-driven JavaScript listeners for input, blur and submit run modular regex validators and update DOM error states.',
    flow: [['Events', 'input, blur, submit'], ['Validators', 'Modular regex rules'], ['Feedback', 'Inline and ARIA states']],
    facts: [['5', 'Password checks'], ['3', 'Events handled'], ['4', 'Technologies used'], ['ARIA', 'Accessible errors']],
    demo: 'validation'
  },
  {
    slug: 'rps',
    title: 'Rock Paper Scissors Game',
    category: 'python',
    type: 'Interactive Python Engine',
    summary: 'A Python game engine with continuous match loops, a randomized opponent, round statistics and score tracking.',
    overview: 'An interactive game showing state tracking, a computer opponent driven by Python’s pseudo-random generator, and persistent round scoring.',
    tech: ['Python 3', 'Random Module', 'Game Logic', 'State Loops'],
    features: [
      'Real-time human versus computer round evaluation',
      'Wins, losses and ties tracked across matches',
      'Input normalizing for capitalization and unexpected entries',
      'Replay loop with a session summary',
      'Modular functions ready for a CLI or GUI'
    ],
    architecture: 'Python while loops for control flow, dictionary lookups for the win/lose rules and random.choice for the computer’s move.',
    flow: [['Player move', 'Normalized input'], ['Rule table', 'Dictionary lookup'], ['Score', 'Wins, losses, ties']],
    facts: [['3', 'Moves'], ['3', 'Outcomes tracked'], ['5', 'Key features'], ['CLI', 'Or GUI ready']],
    demo: 'rps'
  },
  {
    slug: 'theme',
    title: 'Light / Dark Theme Toggle',
    category: 'web',
    type: 'UI/UX Engineering',
    summary: 'A theming system built on CSS custom properties, with smooth transitions, saved choice and system detection.',
    overview: 'A theme toggle module demonstrating clean CSS variable switching, remembered user preference and respect for the operating system’s color scheme.',
    tech: ['JavaScript', 'CSS Variables', 'LocalStorage'],
    features: [
      'Instant switching without a reload or layout flash',
      'Automatic prefers-color-scheme detection',
      'Preference saved with localStorage',
      'Smooth transitions on color properties',
      'Accessible toggle with screen-reader status'
    ],
    architecture: 'A data-theme attribute on the root element, paired with scoped CSS variable cascades.',
    flow: [['Preference', 'Saved or system'], ['data-theme', 'Root attribute'], ['CSS variables', 'Cascade to the UI']],
    facts: [['2', 'Themes'], ['3', 'Technologies used'], ['5', 'Key features'], ['1', 'Root attribute to switch']]
  }
];

/* Business websites use their screenshot; applications use drawn SVG artwork. */
(() => {
  const P = '#ff008a', G = '#53bc28', V = '#6958d5', L = '#83f36e', O = '#fe8a2e', B = '#60aed5';
  const wrap = body => `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="480" height="300" fill="#101012"/>${body}</svg>`;
  const shots = Object.fromEntries(PROJECTS.filter(p => p.video).map(p => [p.slug, `<img src="assets/projects/${p.slug}.jpg" alt="" width="960" height="600">`]));
  window.ART = {
    ...shots,
    cake: wrap(`<path d="M130 238h220M150 238v-52h180v52M178 186v-46h124v46M206 140v-38h68v38" stroke="${P}"/>
      <path d="M150 200q15 18 30 0t30 0 30 0 30 0 30 0 30 0M178 152q15 16 31 0t31 0 31 0 31 0" stroke="${L}"/>
      <path d="M240 102V78" stroke="${V}"/><path d="M240 66q-9-10 0-22 9 12 0 22z" fill="${O}" stroke="${O}"/>`),
    cart: wrap(`<path d="M110 80h34l30 112h130l28-80H156" stroke="${P}"/><circle cx="190" cy="226" r="13" stroke="${L}"/><circle cx="288" cy="226" r="13" stroke="${L}"/>
      <path d="M196 112V74h46v38M254 112V56h44v56" stroke="${V}"/><path d="M186 140h122M194 166h104" stroke="${B}"/>`),
    notes: wrap(`<rect x="96" y="66" width="130" height="150" rx="10" stroke="${V}" transform="rotate(-7 160 140)"/>
      <rect x="258" y="74" width="126" height="150" rx="10" stroke="${G}" transform="rotate(6 320 150)"/>
      <rect x="170" y="60" width="142" height="176" rx="10" fill="#101012" stroke="${P}"/>
      <path d="M194 104h94M194 132h94M194 160h62" stroke="#fff" stroke-opacity=".75"/><path d="M194 200l10 10 20-22" stroke="${L}"/>`),
    validation: wrap(`<rect x="104" y="62" width="272" height="46" rx="10" stroke="${G}"/><path d="M126 85h110" stroke="#fff" stroke-opacity=".75"/><path d="M332 85l9 9 17-19" stroke="${L}"/>
      <rect x="104" y="128" width="272" height="46" rx="10" stroke="${P}"/><path d="M126 151h70" stroke="#fff" stroke-opacity=".75"/><path d="M338 143l16 16M354 143l-16 16" stroke="${P}"/>
      <path d="M106 210h58" stroke="${P}" stroke-width="9"/><path d="M178 210h58" stroke="${O}" stroke-width="9"/><path d="M250 210h58" stroke="${L}" stroke-width="9"/><path d="M322 210h52" stroke="#fff" stroke-opacity=".2" stroke-width="9"/>`),
    rps: wrap(`<circle cx="130" cy="150" r="46" stroke="${P}"/><path d="M106 138l22-14 26 12 4 28-22 14-26-8z" stroke="${P}"/>
      <rect x="204" y="100" width="76" height="100" rx="8" stroke="${L}"/><path d="M222 128h40M222 150h40M222 172h24" stroke="${L}"/>
      <path d="M322 104l54 74M380 104l-54 74" stroke="${V}"/><circle cx="318" cy="190" r="14" stroke="${V}"/><circle cx="388" cy="190" r="14" stroke="${V}"/>`),
    theme: wrap(`<rect x="120" y="92" width="240" height="116" rx="58" stroke="${V}"/><circle cx="302" cy="150" r="40" fill="${P}" stroke="${P}"/>
      <circle cx="178" cy="150" r="16" stroke="${O}"/><path d="M178 116v6M178 178v6M144 150h6M206 150h6M154 126l4 4M198 170l4 4M154 174l4-4M198 130l4-4" stroke="${O}"/>
      <path d="M314 170a26 26 0 0 1-20-40 26 26 0 1 0 32 32 26 26 0 0 1-12 8z" fill="#101012" stroke="none"/>`)
  };
})();
