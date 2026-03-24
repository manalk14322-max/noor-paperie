const COLLECTION_IMAGE_POOL = {
  blush: "https://images.unsplash.com/photo-1743385779312-73ea241025d8?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=60&w=1200",
  floral: "https://images.unsplash.com/photo-1764818958908-d5efcec563d1?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=60&w=1200",
  studio: "https://images.unsplash.com/photo-1764818958942-f104ba6f8358?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=60&w=1200",
  planner: "https://images.unsplash.com/photo-1767216516661-deb40df6f489?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=60&w=1200",
  grid: "https://images.unsplash.com/photo-1765917921201-579794d9a55e?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=60&w=1200",
  cute: "https://images.unsplash.com/photo-1706249433832-9705756d9916?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=60&w=1200"
};

const PAGE_BADGES = {
  lined: "Lined",
  grid: "Grid",
  blank: "Blank",
  dotted: "Dotted",
  planners: "Planner",
  "floral-covers": "Floral",
  hardcovers: "Hardcover",
  "pocket-sizes": "Pocket",
  "daily-journals": "Daily",
  "travel-journals": "Travel"
};

const COLLECTION_PRODUCT_SEEDS = [
  { id: "pastel-margin-notebook", name: "Pastel Margin Notebook", category: "Notebook", price: 1850, stock: "in-stock", imageKey: "blush", tag: "lined", badge: "Best seller", copy: "Ruled notebook with a soft premium cover for neat class notes and a polished desk look." },
  { id: "ivory-class-notes-book", name: "Ivory Class Notes Book", category: "Notebook", price: 1920, stock: "in-stock", imageKey: "blush", tag: "lined", copy: "A refined lined paper format made for lecture notes, revision lists, and everyday study use." },
  { id: "lecture-ribbon-notebook", name: "Lecture Ribbon Notebook", category: "Notebook", price: 2080, stock: "low", imageKey: "studio", tag: "lined", copy: "Clean ruled pages with a ribbon marker and a quiet beige palette for elevated note taking." },
  { id: "soft-beige-ruled-pad", name: "Soft Beige Ruled Pad", category: "Notebook", price: 1740, stock: "in-stock", imageKey: "studio", tag: "lined", copy: "A lighter soft-tone ruled pad for classroom notes, summaries, and tidy handwriting layouts." },
  { id: "campus-daily-notes", name: "Campus Daily Notes", category: "Notebook", price: 2140, stock: "in-stock", imageKey: "planner", tag: "lined", copy: "Structured ruled pages for daily college note taking with a premium stationery feel." },

  { id: "grid-study-ledger", name: "Grid Study Ledger", category: "Notebook", price: 1950, stock: "low", imageKey: "grid", tag: "grid", copy: "Checked pages for diagrams, clean margins, and more structured problem-solving notes." },
  { id: "geometry-note-book", name: "Geometry Note Book", category: "Notebook", price: 2050, stock: "in-stock", imageKey: "grid", tag: "grid", copy: "A grid notebook styled for maths practice, graphs, revision, and straight visual alignment." },
  { id: "math-revision-grid-book", name: "Math Revision Grid Book", category: "Notebook", price: 2190, stock: "in-stock", imageKey: "planner", tag: "grid", copy: "Academic grid pages with a cleaner cover direction for school and tuition routines." },
  { id: "study-blocks-notebook", name: "Study Blocks Notebook", category: "Notebook", price: 2110, stock: "low", imageKey: "studio", tag: "grid", copy: "Neat block-grid format for charts, formulas, and organized semester revision planning." },
  { id: "structured-squares-register", name: "Structured Squares Register", category: "Notebook", price: 2340, stock: "in-stock", imageKey: "cute", tag: "grid", copy: "Premium grid pages designed for students who prefer cleaner, more measured layouts." },

  { id: "bloom-sketch-journal", name: "Bloom Sketch Journal", category: "Journal", price: 2440, stock: "in-stock", imageKey: "floral", tag: "blank", copy: "Blank pages and a softer cover mood for sketching, journaling, and freeform desk routines." },
  { id: "quiet-canvas-journal", name: "Quiet Canvas Journal", category: "Journal", price: 2590, stock: "in-stock", imageKey: "blush", tag: "blank", copy: "An open page journal with a calm minimal finish for writing, sketching, and memory keeping." },
  { id: "open-page-storybook", name: "Open Page Storybook", category: "Journal", price: 2680, stock: "low", imageKey: "studio", tag: "blank", copy: "Creative blank paper for journal spreads, lists, illustration, and aesthetic desk styling." },
  { id: "soft-white-freeform-book", name: "Soft White Freeform Book", category: "Journal", price: 2260, stock: "in-stock", imageKey: "cute", tag: "blank", copy: "A blank format notebook for reflective writing, doodles, and softer paper-led gifting." },
  { id: "artist-desk-notebook", name: "Artist Desk Notebook", category: "Notebook", price: 2380, stock: "in-stock", imageKey: "planner", tag: "blank", copy: "Plain inner pages with a cleaner premium cover for sketch notes and creative work." },

  { id: "dot-bloom-journal", name: "Dot Bloom Journal", category: "Journal", price: 2490, stock: "in-stock", imageKey: "floral", tag: "dotted", copy: "Flexible dotted pages for bullet journaling, habit trackers, and neat decorative spreads." },
  { id: "habit-tracker-journal", name: "Habit Tracker Journal", category: "Journal", price: 2320, stock: "in-stock", imageKey: "cute", tag: "dotted", copy: "Dotted journaling pages made for routines, goals, and pretty daily progress pages." },
  { id: "minimal-bullet-notebook", name: "Minimal Bullet Notebook", category: "Notebook", price: 2150, stock: "low", imageKey: "grid", tag: "dotted", copy: "A cleaner dotted notebook for custom layouts, class planning, and aesthetic list making." },
  { id: "focus-dot-ledger", name: "Focus Dot Ledger", category: "Notebook", price: 2240, stock: "in-stock", imageKey: "studio", tag: "dotted", copy: "Dotted note layouts with a premium retail finish and smoother visual spacing." },
  { id: "lavender-dot-journal", name: "Lavender Dot Journal", category: "Journal", price: 2580, stock: "in-stock", imageKey: "floral", tag: "dotted", copy: "A cute dotted journal with a softer color mood for girls who like decorative planning." },

  { id: "semester-reset-planner", name: "Semester Reset Planner", category: "Planner", price: 3290, stock: "in-stock", imageKey: "planner", tag: "planners", badge: "Planner", copy: "A structured planner for subjects, assignments, study goals, and polished semester resets." },
  { id: "weekly-study-planner", name: "Weekly Study Planner", category: "Planner", price: 3480, stock: "low", imageKey: "planner", tag: "planners", copy: "Weekly planning pages that keep revision, classes, and personal routines in one premium book." },
  { id: "exam-prep-planner", name: "Exam Prep Planner", category: "Planner", price: 3380, stock: "in-stock", imageKey: "grid", tag: "planners", copy: "Focused planning spreads for test prep, deadlines, revision blocks, and academic targets." },
  { id: "project-timeline-planner", name: "Project Timeline Planner", category: "Planner", price: 3570, stock: "in-stock", imageKey: "studio", tag: "planners", copy: "A smart planner format for projects, deadlines, content schedules, and long-form study planning." },
  { id: "daily-agenda-book", name: "Daily Agenda Book", category: "Planner", price: 3190, stock: "low", imageKey: "cute", tag: "planners", copy: "Compact day-by-day planning pages with a more feminine stationery mood and premium styling." },

  { id: "bloom-cover-journal", name: "Bloom Cover Journal", category: "Journal", price: 2790, stock: "in-stock", imageKey: "floral", tag: "floral-covers", badge: "Floral edit", copy: "Decorative floral cover styling for journaling, gifting, and premium shelf appeal." },
  { id: "pressed-flower-journal", name: "Pressed Flower Journal", category: "Journal", price: 2890, stock: "in-stock", imageKey: "floral", tag: "floral-covers", copy: "A floral journal direction with a softer premium presentation and gift-friendly finish." },
  { id: "petal-notes-journal", name: "Petal Notes Journal", category: "Journal", price: 2670, stock: "low", imageKey: "cute", tag: "floral-covers", copy: "Pretty floral-inspired journaling pages for decorative writing and feminine desk setups." },
  { id: "garden-letter-journal", name: "Garden Letter Journal", category: "Journal", price: 2840, stock: "in-stock", imageKey: "studio", tag: "floral-covers", copy: "A soft giftable journal with floral styling and a more premium stationery-store finish." },
  { id: "rose-dust-notebook", name: "Rose Dust Notebook", category: "Notebook", price: 2460, stock: "in-stock", imageKey: "blush", tag: "floral-covers", copy: "Light floral cover detailing on a notebook made for study notes and cute desk styling." },

  { id: "hardcover-study-archive", name: "Hardcover Study Archive", category: "Notebook", price: 2980, stock: "in-stock", imageKey: "planner", tag: "hardcovers", badge: "Hardcover", copy: "A sturdier premium notebook with a harder cover feel for long-term note keeping." },
  { id: "linen-spine-journal", name: "Linen Spine Journal", category: "Journal", price: 3140, stock: "in-stock", imageKey: "floral", tag: "hardcovers", copy: "Hardbound journaling with a clean linen-inspired finish and elevated gifting presence." },
  { id: "classic-desk-chronicle", name: "Classic Desk Chronicle", category: "Journal", price: 3260, stock: "low", imageKey: "studio", tag: "hardcovers", copy: "A structured hardcover journal made for premium note taking and longer writing sessions." },
  { id: "walnut-cover-notebook", name: "Walnut Cover Notebook", category: "Notebook", price: 2870, stock: "in-stock", imageKey: "cute", tag: "hardcovers", copy: "A more mature hardcover notebook style with neat paper flow and a durable outer shell." },
  { id: "keepsake-journal-book", name: "Keepsake Journal Book", category: "Journal", price: 3320, stock: "in-stock", imageKey: "planner", tag: "hardcovers", copy: "Premium hardcover journaling designed for memory keeping, gifting, and a polished shelf display." },

  { id: "pocket-notes-mini", name: "Pocket Notes Mini", category: "Notebook", price: 1420, stock: "in-stock", imageKey: "blush", tag: "pocket-sizes", badge: "Pocket", copy: "Small format notebook for quick notes, bag storage, and portable everyday writing." },
  { id: "mini-daily-memo", name: "Mini Daily Memo", category: "Journal", price: 1510, stock: "low", imageKey: "cute", tag: "pocket-sizes", copy: "A petite memo journal for errands, reminders, mini reflections, and on-the-go notes." },
  { id: "carry-along-journal", name: "Carry Along Journal", category: "Journal", price: 1660, stock: "in-stock", imageKey: "studio", tag: "pocket-sizes", copy: "Pocket-size journaling made for tote bags, classes, and everyday portable paper habits." },
  { id: "petite-grid-notes", name: "Petite Grid Notes", category: "Notebook", price: 1490, stock: "in-stock", imageKey: "grid", tag: "pocket-sizes", copy: "Compact grid pages for quick calculations, mini lists, and practical daily note capture." },
  { id: "mini-lecture-companion", name: "Mini Lecture Companion", category: "Notebook", price: 1580, stock: "low", imageKey: "planner", tag: "pocket-sizes", copy: "A small study notebook sized for class bags, quick outlines, and everyday carry." },

  { id: "softcover-daily-journal", name: "Softcover Daily Journal", category: "Journal", price: 2380, stock: "low", imageKey: "floral", tag: "daily-journals", badge: "Daily", copy: "A lightweight daily writing journal with a soft feminine feel and cleaner visual styling." },
  { id: "morning-pages-journal", name: "Morning Pages Journal", category: "Journal", price: 2520, stock: "in-stock", imageKey: "blush", tag: "daily-journals", copy: "Daily-use pages for reflection, writing rituals, and quiet desk moments each morning." },
  { id: "gratitude-ritual-notebook", name: "Gratitude Ritual Notebook", category: "Notebook", price: 2310, stock: "in-stock", imageKey: "cute", tag: "daily-journals", copy: "A cute daily notebook for gratitude lists, reflections, and calmer premium journaling routines." },
  { id: "daily-reset-journal", name: "Daily Reset Journal", category: "Journal", price: 2470, stock: "in-stock", imageKey: "studio", tag: "daily-journals", copy: "Clean daily prompts and refined pages for soft planning, routine resets, and journaling." },
  { id: "reflection-notes-book", name: "Reflection Notes Book", category: "Notebook", price: 2260, stock: "low", imageKey: "planner", tag: "daily-journals", copy: "A simple daily notebook format for check-ins, reminders, and thoughtful end-of-day notes." },

  { id: "everyday-note-archive", name: "Everyday Note Archive", category: "Notebook", price: 2190, stock: "in-stock", imageKey: "blush", tag: "travel-journals", badge: "Travel", copy: "Portable note pages for lists, travel plans, quick sketches, and day-to-day writing." },
  { id: "voyage-memory-journal", name: "Voyage Memory Journal", category: "Journal", price: 2640, stock: "in-stock", imageKey: "floral", tag: "travel-journals", copy: "A travel journal style built for memories, itinerary notes, photos, and keepsake writing." },
  { id: "travel-plans-notebook", name: "Travel Plans Notebook", category: "Notebook", price: 2080, stock: "low", imageKey: "planner", tag: "travel-journals", copy: "A structured notebook for packing lists, routes, budgets, and polished travel planning." },
  { id: "passport-pocket-journal", name: "Passport Pocket Journal", category: "Journal", price: 1980, stock: "in-stock", imageKey: "cute", tag: "travel-journals", copy: "Compact journaling pages for carry-on bags, weekend notes, and memories on the move." },
  { id: "weekend-sketch-ledger", name: "Weekend Sketch Ledger", category: "Notebook", price: 2350, stock: "in-stock", imageKey: "studio", tag: "travel-journals", copy: "A portable creative notebook for trips, small sketches, and collected travel notes." },
  { id: "carry-on-memory-book", name: "Carry On Memory Book", category: "Journal", price: 2460, stock: "in-stock", imageKey: "planner", tag: "travel-journals", copy: "A compact premium journal for boarding notes, mini memories, and travel-day checklists." },
  { id: "city-trip-notes", name: "City Trip Notes", category: "Notebook", price: 2180, stock: "low", imageKey: "floral", tag: "travel-journals", copy: "A neat travel notebook for quick city plans, cafe notes, and lighter on-the-go journaling." }
];

const COLLECTION_PRODUCTS = COLLECTION_PRODUCT_SEEDS.map((product, index) => {
  const compareOffset = product.category === "Planner" ? 420 : product.price < 1800 ? 260 : 320;
  return {
    ...product,
    type: product.category.toLowerCase(),
    categoryLabel: product.category,
    badge: product.badge || PAGE_BADGES[product.tag],
    compareAt: product.price + compareOffset,
    image: COLLECTION_IMAGE_POOL[product.imageKey],
    link: "product.html",
    featured: index + 1,
    tags: [product.tag]
  };
});

const STORE_EXTRAS = [
  { id: "soft-mint-pen-set", name: "Soft Mint Pen Set", category: "Pens", price: 980, image: COLLECTION_IMAGE_POOL.studio, link: "product.html#related" },
  { id: "cloud-study-highlighters", name: "Cloud Study Highlighters", category: "Highlighters", price: 1290, image: COLLECTION_IMAGE_POOL.grid, link: "product.html#related" },
  { id: "lettering-sticker-book", name: "Lettering Sticker Book", category: "Stickers", price: 860, image: COLLECTION_IMAGE_POOL.floral, link: "product.html#related" },
  { id: "washi-tape-stack", name: "Washi Tape Stack", category: "Washi Tape", price: 790, image: COLLECTION_IMAGE_POOL.blush, link: "product.html#related" },
  { id: "desk-carry-pouch", name: "Desk Carry Pouch", category: "Accessories", price: 1650, image: COLLECTION_IMAGE_POOL.planner, link: "product.html#related" }
];

const PRODUCTS = [...COLLECTION_PRODUCTS, ...STORE_EXTRAS];

const CATEGORY_PAGES = {
  "collection.html": {
    pageTitle: "Noor Paperie | Notebooks / Journals",
    metaDescription: "Browse Noor Paperie notebooks and journals with refined filters, premium product cards, and a clean modern stationery collection layout.",
    utilityText: "Notebooks / Journals | Pakistan | PKR Rs.",
    pillText: "Collection",
    announcementText: "Free shipping above Rs. 3,000 on notebooks, journals, and curated desk essentials",
    logoTag: "Collection edit",
    heading: "Notebooks / Journals",
    intro: "Browse a fuller notebook and journal catalog with a direct image-led product grid, cleaner filters, and stronger premium stationery presentation.",
    stats: ["50 curated picks", "3-column desktop grid", "Live search + filters"]
  },
  "lined.html": {
    pageTitle: "Noor Paperie | Lined Notebooks",
    metaDescription: "Explore lined notebooks by Noor Paperie with premium styling, clean layouts, and notebook options ready for classes and study routines.",
    utilityText: "Lined Notebooks | Pakistan | PKR Rs.",
    pillText: "Lined",
    announcementText: "Ruled notebooks curated for lecture notes, neat writing, and everyday class routines.",
    logoTag: "Lined edit",
    heading: "Lined Notebooks",
    intro: "A cleaner selection of ruled notebooks for class notes, lecture summaries, and tidy daily writing with a premium storefront feel.",
    stats: ["5 lined styles", "Class-ready pages", "Neat writing format"],
    catalogTag: "lined"
  },
  "grid.html": {
    pageTitle: "Noor Paperie | Grid Notebooks",
    metaDescription: "Shop Noor Paperie grid notebooks with structured layouts, premium product cards, and a cleaner stationery presentation.",
    utilityText: "Grid Notebooks | Pakistan | PKR Rs.",
    pillText: "Grid",
    announcementText: "Grid page notebooks for planning, diagrams, bullet notes, and structured revision layouts.",
    logoTag: "Grid edit",
    heading: "Grid Notebooks",
    intro: "Structured page layouts for planning, charts, organized notes, and students who prefer cleaner visual alignment.",
    stats: ["5 grid styles", "Study planning ready", "Structured page format"],
    catalogTag: "grid"
  },
  "blank.html": {
    pageTitle: "Noor Paperie | Blank Page Journals",
    metaDescription: "Discover blank page journals with a premium Noor Paperie collection layout built for free writing, sketching, and reflective journaling.",
    utilityText: "Blank Page Journals | Pakistan | PKR Rs.",
    pillText: "Blank",
    announcementText: "Blank page journals for free writing, sketching, memory keeping, and creative journaling.",
    logoTag: "Blank edit",
    heading: "Blank Page Journals",
    intro: "Open-format journals and notebooks designed for sketching, reflective writing, free layouts, and giftable creative paper goods.",
    stats: ["5 open-format picks", "Creative page freedom", "Sketch and journal ready"],
    catalogTag: "blank"
  },
  "dotted.html": {
    pageTitle: "Noor Paperie | Dotted Journals",
    metaDescription: "Browse dotted journals and versatile notebook layouts in a premium Noor Paperie stationery collection page.",
    utilityText: "Dotted Journals | Pakistan | PKR Rs.",
    pillText: "Dotted",
    announcementText: "Flexible dotted layouts for bullet journaling, habit tracking, and aesthetic planning routines.",
    logoTag: "Dotted edit",
    heading: "Dotted Journals",
    intro: "Flexible dotted page options for bullet journaling, trackers, planning spreads, and aesthetic desk routines.",
    stats: ["5 dotted picks", "Bullet journal ready", "Flexible layouts"],
    catalogTag: "dotted"
  },
  "planners.html": {
    pageTitle: "Noor Paperie | Planners",
    metaDescription: "Shop Noor Paperie planners and structured study journals with premium collection styling and clean product browsing.",
    utilityText: "Planners | Pakistan | PKR Rs.",
    pillText: "Planners",
    announcementText: "Planners and study journals built for schedules, semester resets, and polished desk organization.",
    logoTag: "Planner edit",
    heading: "Planners",
    intro: "Planning-focused stationery for semester structure, weekly scheduling, study management, and gift-worthy organization edits.",
    stats: ["5 planning picks", "Semester structure", "Routine-building layouts"],
    catalogTag: "planners"
  },
  "floral-covers.html": {
    pageTitle: "Noor Paperie | Floral Cover Journals",
    metaDescription: "Explore floral cover journals from Noor Paperie with premium visuals, gift-friendly styling, and feminine stationery presentation.",
    utilityText: "Floral Covers | Pakistan | PKR Rs.",
    pillText: "Floral",
    announcementText: "Floral cover journals with a softer visual direction for gifting, journaling, and pretty desk setups.",
    logoTag: "Floral edit",
    heading: "Floral Cover Journals",
    intro: "Decorative floral journals and feminine paper goods styled for gifting, journaling, and premium shelf appeal.",
    stats: ["5 floral picks", "Gift-friendly look", "Soft feminine styling"],
    catalogTag: "floral-covers"
  },
  "hardcovers.html": {
    pageTitle: "Noor Paperie | Hardcover Journals",
    metaDescription: "Browse hardcover journals and premium planners by Noor Paperie with an elevated stationery collection experience.",
    utilityText: "Hardcover Journals | Pakistan | PKR Rs.",
    pillText: "Hardcover",
    announcementText: "Hardcover journals and planners with a more premium feel for gifting and elevated everyday use.",
    logoTag: "Hardcover edit",
    heading: "Hardcover Journals",
    intro: "A polished selection of harder-cover paper goods for customers who want more structure, durability, and a premium finish.",
    stats: ["5 hardcover picks", "Premium finish", "Gift-worthy structure"],
    catalogTag: "hardcovers"
  },
  "pocket-sizes.html": {
    pageTitle: "Noor Paperie | Pocket Notepads",
    metaDescription: "Discover compact pocket notebooks and portable journals with Noor Paperie's premium stationery collection styling.",
    utilityText: "Pocket Notepads | Pakistan | PKR Rs.",
    pillText: "Pocket",
    announcementText: "Portable note formats for quick lists, mini journaling, and everyday carry stationery.",
    logoTag: "Pocket edit",
    heading: "Pocket Notepads",
    intro: "Compact notebooks and portable journaling formats designed for quick notes, bag-friendly storage, and on-the-go writing.",
    stats: ["5 compact styles", "Bag-friendly sizing", "Portable paper goods"],
    catalogTag: "pocket-sizes"
  },
  "daily-journals.html": {
    pageTitle: "Noor Paperie | Daily Journals",
    metaDescription: "Shop daily journals by Noor Paperie with premium stationery styling designed for consistent writing and reflective routines.",
    utilityText: "Daily Journals | Pakistan | PKR Rs.",
    pillText: "Daily",
    announcementText: "Daily journals for reflective writing, routine building, and softly styled desk rituals.",
    logoTag: "Daily edit",
    heading: "Daily Journals",
    intro: "Daily-use journals for quiet writing routines, gratitude pages, reflective notes, and elevated everyday paper habits.",
    stats: ["5 daily picks", "Reflective writing", "Routine-ready formats"],
    catalogTag: "daily-journals"
  },
  "travel-journals.html": {
    pageTitle: "Noor Paperie | Travel Journals",
    metaDescription: "Explore travel journals and portable notebook options with Noor Paperie's refined stationery collection design.",
    utilityText: "Travel Journals | Pakistan | PKR Rs.",
    pillText: "Travel",
    announcementText: "Portable travel journals for memories, planning, lists, and journaling on the go.",
    logoTag: "Travel edit",
    heading: "Travel Journals",
    intro: "Portable notebook and journal styles designed for memory keeping, daily carry, lighter packing, and on-the-go writing.",
    stats: ["7 travel-ready picks", "Portable formats", "Light carry designs"],
    catalogTag: "travel-journals"
  }
};

const CART_KEY = "noor-paperie-cart-count";
const WISHLIST_KEY = "noor-paperie-wishlist";

document.addEventListener("DOMContentLoaded", () => {
  initMegaMenu();
  initMobileMenu();
  initCollectionCategoryPage();
  initSearch();
  initWishlist();
  initCart();
  initCollectionFilters();
  initGallery();
  initSteppers();
});

function formatPrice(value) {
  return `PKR ${Number(value).toLocaleString("en-PK")}`;
}

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    return;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getCollectionProductsForPage(currentFile) {
  const config = CATEGORY_PAGES[currentFile];
  if (!config?.catalogTag) return [...COLLECTION_PRODUCTS];
  return COLLECTION_PRODUCTS.filter((product) => product.tags.includes(config.catalogTag));
}

function createProductCardMarkup(product) {
  const stockLabel = product.stock === "low" ? "Low stock" : "In stock";
  const badge = product.badge ? `<span class="sale-badge">${escapeHtml(product.badge)}</span>` : "";

  return `
    <article class="product-card" data-product-card data-name="${escapeHtml(product.name)}" data-type="${escapeHtml(product.type)}" data-stock="${escapeHtml(product.stock)}" data-price="${product.price}" data-featured="${product.featured}" data-purchase-root>
      <button class="icon-button wishlist-btn" type="button" data-wishlist-button data-product-id="${escapeHtml(product.id)}" aria-label="Add ${escapeHtml(product.name)} to wishlist" aria-pressed="false"><svg class="icon" aria-hidden="true"><use href="assets/images/icons.svg#icon-heart"></use></svg></button>
      <a class="product-card__media" href="${escapeHtml(product.link)}"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" decoding="async"></a>
      <div class="product-card__body">
        ${badge}
        <a class="product-card__name" href="${escapeHtml(product.link)}">${escapeHtml(product.name)}</a>
        <p class="product-card__copy">${escapeHtml(product.copy)}</p>
        <div class="price-stack"><strong>${formatPrice(product.price)}</strong><span class="compare-price">${formatPrice(product.compareAt)}</span></div>
        <div class="product-note"><span>${escapeHtml(product.categoryLabel)}</span><span>${stockLabel}</span></div>
        <a class="button button--secondary button--full" href="${escapeHtml(product.link)}">Choose options</a>
      </div>
    </article>
  `;
}

function renderCollectionCards(grid, products) {
  grid.innerHTML = products.map((product) => createProductCardMarkup(product)).join("");
}

function initCollectionCategoryPage() {
  const grid = document.querySelector("[data-collection-grid]");
  if (!grid) return;

  const currentFile = window.location.pathname.split("/").pop().toLowerCase() || "index.html";
  const config = CATEGORY_PAGES[currentFile];
  if (!config) return;

  document.title = config.pageTitle;
  document.querySelector("meta[name='description']")?.setAttribute("content", config.metaDescription);

  const utilityText = document.querySelector(".utility-bar__inner > div:first-child");
  if (utilityText) utilityText.textContent = config.utilityText;

  const pill = document.querySelector(".announcement-bar__pill");
  if (pill) pill.textContent = config.pillText;

  const announcementText = document.querySelector(".announcement-bar__inner span:last-child");
  if (announcementText) announcementText.textContent = config.announcementText;

  const logoTag = document.querySelector(".logo__tag");
  if (logoTag) logoTag.textContent = config.logoTag;

  const heading = document.querySelector(".collection-hero h1");
  if (heading) heading.textContent = config.heading;

  const intro = document.querySelector(".collection-hero .muted");
  if (intro) intro.textContent = config.intro;

  const breadcrumbCurrent = document.querySelector(".breadcrumb span:last-child");
  if (breadcrumbCurrent) breadcrumbCurrent.textContent = config.heading;

  const stats = document.querySelectorAll(".collection-hero .inline-stats span");
  config.stats.forEach((value, index) => {
    if (stats[index]) stats[index].textContent = value;
  });

  renderCollectionCards(grid, getCollectionProductsForPage(currentFile));

  document.querySelectorAll(".category-pill").forEach((link) => {
    link.classList.toggle("is-current", link.getAttribute("href") === currentFile);
  });

  document.querySelectorAll(".subcategory-chip, .filter-list a, .mega-menu__list a").forEach((link) => {
    link.classList.toggle("is-current", link.getAttribute("href") === currentFile);
  });
}

function initMegaMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-mega-menu]");
  if (!toggle || !menu) return;

  const close = () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) close();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

function initMobileMenu() {
  const toggle = document.querySelector("[data-mobile-toggle]");
  const panel = document.querySelector("[data-mobile-panel]");
  if (!toggle || !panel) return;

  const open = () => {
    panel.classList.add("is-open");
    document.body.classList.add("menu-open");
  };

  const close = () => {
    panel.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  toggle.addEventListener("click", open);
  panel.querySelectorAll("[data-mobile-close]").forEach((item) => item.addEventListener("click", close));
  panel.querySelectorAll("a").forEach((item) => item.addEventListener("click", close));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

function initSearch() {
  const shells = document.querySelectorAll(".search-shell");
  if (!shells.length) return;

  shells.forEach((shell) => {
    const input = shell.querySelector("[data-search-input]");
    const results = shell.querySelector("[data-search-results]");
    if (!input || !results) return;

    const renderResults = (query) => {
      const value = query.trim().toLowerCase();
      if (!value) {
        results.classList.remove("is-visible");
        results.innerHTML = "";
        return;
      }

      const matches = PRODUCTS.filter((product) => {
        return product.name.toLowerCase().includes(value) || product.category.toLowerCase().includes(value);
      }).slice(0, 6);

      if (!matches.length) {
        results.classList.add("is-visible");
        results.innerHTML = `<div class="search-result"><div></div><div><div class="search-result__title">No matching products</div><div class="search-result__meta">Try notebooks, journals, pens, or tapes.</div></div><div class="search-result__price">Browse</div></div>`;
        return;
      }

      results.classList.add("is-visible");
      results.innerHTML = matches.map((product) => `
        <a class="search-result" href="${product.link}">
          <span class="search-result__thumb"><img src="${product.image}" alt="${product.name}"></span>
          <span>
            <span class="search-result__title">${product.name}</span>
            <span class="search-result__meta">${product.category}</span>
          </span>
          <span class="search-result__price">${formatPrice(product.price)}</span>
        </a>
      `).join("");
    };

    input.addEventListener("input", (event) => renderResults(event.target.value));
    input.addEventListener("focus", (event) => renderResults(event.target.value));
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        const first = results.querySelector("a");
        if (first) window.location.href = first.href;
      }
    });

    document.addEventListener("click", (event) => {
      if (!shell.contains(event.target)) {
        results.classList.remove("is-visible");
      }
    });
  });
}

function initWishlist() {
  const saved = new Set(safeRead(WISHLIST_KEY, []));
  document.querySelectorAll("[data-wishlist-button]").forEach((button) => {
    const id = button.dataset.productId;
    if (!id) return;

    syncWishlistButton(button, saved.has(id));
    button.addEventListener("click", () => {
      if (saved.has(id)) {
        saved.delete(id);
      } else {
        saved.add(id);
      }
      syncWishlistButton(button, saved.has(id));
      safeWrite(WISHLIST_KEY, [...saved]);
    });
  });
}

function syncWishlistButton(button, active) {
  button.classList.toggle("is-active", active);
  button.setAttribute("aria-pressed", String(active));
}

function initCart() {
  let count = Number(safeRead(CART_KEY, 0)) || 0;
  const badges = document.querySelectorAll("[data-cart-count]");

  const syncCount = () => {
    badges.forEach((badge) => {
      badge.textContent = count;
      badge.hidden = count === 0;
    });
    safeWrite(CART_KEY, count);
  };

  syncCount();

  document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
    button.addEventListener("click", () => {
      const output = button.closest("[data-purchase-root]")?.querySelector("[data-quantity-output]");
      const quantity = output ? Number(output.textContent) || 1 : 1;
      count += quantity;
      syncCount();
      const original = button.textContent;
      button.textContent = "Added";
      window.setTimeout(() => {
        button.textContent = original;
      }, 1200);
    });
  });
}

function initCollectionFilters() {
  const grid = document.querySelector("[data-collection-grid]");
  if (!grid) return;

  const cards = [...grid.querySelectorAll("[data-product-card]")];
  const priceInputs = [...document.querySelectorAll("[name='price-filter']")];
  const stockInputs = [...document.querySelectorAll("[name='stock-filter']")];
  const typeInputs = [...document.querySelectorAll("[name='type-filter']")];
  const searchInput = document.querySelector("[data-collection-search]");
  const sortInput = document.querySelector("[data-sort]");
  const count = document.querySelector("[data-product-count]");
  const emptyState = document.querySelector("[data-empty-state]");

  const matchesPrice = (productPrice, activePrice) => {
    if (activePrice === "under-2000") return productPrice < 2000;
    if (activePrice === "2000-3000") return productPrice >= 2000 && productPrice <= 3000;
    if (activePrice === "over-3000") return productPrice > 3000;
    return true;
  };

  const applyFilters = () => {
    const activePrice = priceInputs.find((input) => input.checked)?.value || "all";
    const activeStocks = stockInputs.filter((input) => input.checked).map((input) => input.value);
    const activeTypes = typeInputs.filter((input) => input.checked).map((input) => input.value);
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const sort = sortInput ? sortInput.value : "featured";

    cards.sort((a, b) => {
      const aPrice = Number(a.dataset.price);
      const bPrice = Number(b.dataset.price);
      if (sort === "price-asc") return aPrice - bPrice;
      if (sort === "price-desc") return bPrice - aPrice;
      if (sort === "alpha") return a.dataset.name.localeCompare(b.dataset.name);
      return Number(a.dataset.featured) - Number(b.dataset.featured);
    }).forEach((card) => grid.append(card));

    let visibleCount = 0;

    cards.forEach((card) => {
      const price = Number(card.dataset.price);
      const stock = card.dataset.stock;
      const type = card.dataset.type;
      const name = card.dataset.name.toLowerCase();
      const visible = matchesPrice(price, activePrice)
        && (!activeStocks.length || activeStocks.includes(stock))
        && (!activeTypes.length || activeTypes.includes(type))
        && (!query || name.includes(query));

      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (count) count.textContent = String(visibleCount);
    if (emptyState) emptyState.classList.toggle("is-visible", visibleCount === 0);
  };

  [...priceInputs, ...stockInputs, ...typeInputs].forEach((input) => input.addEventListener("change", applyFilters));
  searchInput?.addEventListener("input", applyFilters);
  sortInput?.addEventListener("change", applyFilters);
  applyFilters();
}

function initGallery() {
  const main = document.querySelector("[data-gallery-main]");
  const thumbs = document.querySelectorAll("[data-gallery-thumb]");
  if (!main || !thumbs.length) return;

  thumbs.forEach((button) => {
    button.addEventListener("click", () => {
      thumbs.forEach((thumb) => thumb.classList.remove("is-active"));
      button.classList.add("is-active");
      main.src = button.dataset.image;
      main.alt = button.dataset.alt || button.querySelector("img")?.alt || main.alt;
    });
  });
}

function initSteppers() {
  document.querySelectorAll("[data-stepper]").forEach((stepper) => {
    const output = stepper.querySelector("[data-quantity-output]");
    const decrement = stepper.querySelector("[data-step='down']");
    const increment = stepper.querySelector("[data-step='up']");
    if (!output || !decrement || !increment) return;

    const setValue = (next) => {
      output.textContent = String(Math.max(1, next));
    };

    decrement.addEventListener("click", () => setValue(Number(output.textContent) - 1));
    increment.addEventListener("click", () => setValue(Number(output.textContent) + 1));
  });
}
