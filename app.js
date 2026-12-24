// ==========================================================================
// The Olson Memory Cabin - Core Application JavaScript
// ==========================================================================

// 1. Family Member Themes & Configuration
const childrenConfig = {
  drew:   { name: "Drew",   icon: "🌲", themeClass: "drew-bg",   textClass: "drew-text",   color: "#2e6244" },
  bryan:  { name: "Bryan",  icon: "🍁", themeClass: "bryan-bg",  textClass: "bryan-text",  color: "#c2591f" },
  reid:   { name: "Reid",   icon: "⛵", themeClass: "reid-bg",   textClass: "reid-text",   color: "#1f648d" },
  elsie:  { name: "Elsie",  icon: "🍓", themeClass: "elsie-bg",  textClass: "elsie-text",  color: "#a82043" },
  alex:   { name: "Alex",   icon: "🐿️", themeClass: "alex-bg",   textClass: "alex-text",   color: "#d48806" },
  nate:   { name: "Nate",   icon: "🥾", themeClass: "nate-bg",   textClass: "nate-text",   color: "#0e7490" },
  lovey:  { name: "Lovey",  icon: "🌸", themeClass: "lovey-bg",  textClass: "lovey-text",  color: "#8b3a62" },
  wally:  { name: "Wally",  icon: "🎣", themeClass: "wally-bg",  textClass: "wally-text",  color: "#7c5c36" },
  family: { name: "Family", icon: "🏡", themeClass: "family-bg", textClass: "family-text", color: "#6b4226" }
};

// ==========================================================================
// 2. Real Home Movies Catalog
// ==========================================================================
// Add each completed, ripped DVD video below.
// Fields:
//   id           : Unique URL slug (e.g., "drews-first-movie") -> #movie/drews-first-movie
//   title        : Movie title shown on the DVD case and its Product Page
//   people       : Single person or array/comma-separated list (e.g., ["drew", "bryan"])
//   years        : Single year or array/comma-separated list (e.g., [2002, 2003]); leave [] if undated
//   description  : Story or memories shown on the Movie Product Page
//   videoUrl     : Google Drive share link ("Anyone with the link" -> Viewer)
//   thumbnailUrl : Optional custom image URL/path; leave "" to auto-load Google Drive's mid-video frame
const rawMovieEntries = [
  {
    id: "drews-first-movie",
    title: "Drew's First Movie",
    people: ["drew"],
    years: [1999, 2000],
    description: "Drew's First Birthday, filled with exciting firsts, silly faces, and one happy baby.",
    videoUrl: "https://drive.google.com/file/d/1c0fLYxoPmJQqN1AJ4Rsq4y8MKfvY_26m/view?usp=sharing",
    thumbnailUrl: "https://drive.google.com/file/d/1xHKxtlWB8ZJyxNNiGSlr0SlsCDS78qm_/view?usp=sharing"
  },
  {
    id: "drews-third-movie",
    title: "Drew's Third Movie",
    people: ["drew", "bryan"],
    years: [2002, 2003],
    description: "A Stray Cat's Strut, he's a lady's cat! Fun moments, scary snakes, and family pictures worth remembering.",
    videoUrl: "https://drive.google.com/file/d/1okWKl2gyY4vez-Bi2DMDLabqYx7HBRSJ/view?usp=sharing",
    thumbnailUrl: "https://drive.google.com/file/d/1gvOllAB_vfSLl6_vgl7ZPI_d4oDHLYsl/view?usp=sharing"
  },
  {
    id: "drews-fourth-movie",
    title: "Drew's Fourth Movie",
    people: ["drew", "bryan"],
    years: [2003, 2004],
    description: "Tractors, Race Cars, and a true Scooby-Doo professional.",
    videoUrl: "https://drive.google.com/file/d/1f8M_gU1WwlVT9MhrRfjVGiGVZjww73Hr/view?usp=sharing",
    thumbnailUrl: "https://drive.google.com/file/d/1oQvvbQ4ORoUrq5iA21kr7gsIKfIg8YG9/view?usp=sharing"
  },
  {
    id: "drews-sixth-movie",
    title: "Drew's Sixth Movie",
    people: ["drew", "reid", "bryan"],
    years: [2005, 2006],
    description: "Your world changes when you're given the coolest younger brother who's ever lived. It makes you feel like a real superhero.",
    videoUrl: "https://drive.google.com/file/d/1h2CfiVmGguj3q-gBSy8u8pBYlr1VoAhT/view?usp=sharing",
    thumbnailUrl: "https://drive.google.com/file/d/1RqZPCdG_cD-9i2p6Xv3xrl-LzgcgjR4H/view?usp=sharing"
  },
  {
    id: "drews-seventh-movie",
    title: "Drew's Seventh Movie",
    people: ["drew", "reid", "bryan"],
    years: [2006, 2007],
    description: "Water gun wars, great books, a whole new level of brothers' fun, and public school embarrassment at its finest.",
    videoUrl: "https://drive.google.com/file/d/1qi4CeO9Ug_c4m35XQiQUKMVukttX17Ne/view?usp=sharing",
    thumbnailUrl: "https://drive.google.com/file/d/1XUZJCEJQyKMzF5i90FfyvZO1sL_xX2wZ/view?usp=sharing"
  },
  {
    id: "drews-seventh-birthday-movie",
    title: "Drew's Seventh Birthday Movie",
    people: ["drew", "reid", "elsie"],
    years: [2006, 2007],
    description: "The guitar shredder saga begins.. With a Tae Kwon Do twist! And one special surprise... Elsie!",
    videoUrl: "https://drive.google.com/file/d/1XzGv-BeVMDfuVoGZXJweR1PSESLGgGo4/view?usp=sharing",
    thumbnailUrl: "https://drive.google.com/file/d/1pj_3EZN5bj31KYR8o1T6fgDxRYixWi7E/view?usp=sharing"
  },
  {
    id: "drews-eleventh-movie",
    title: "Drew's Eleventh Movie",
    people: ["drew", "reid", "elsie"],
    years: [2009, 2010, 2011],
    description: "It's official, they're a band! Rocking moments, Maple Syrup magic, Winter Wonderland with Grandma, and Baseball memories.",
    videoUrl: "https://drive.google.com/file/d/1aGmfdkR1sTmsY1QerctD-ckJ-9jXCg4J/view?usp=sharing",
    thumbnailUrl: "https://drive.google.com/file/d/1IbTleh7dIAoCUZAkh8poxWQ8hFswJsMU/view?usp=sharing"
  },
  {
    id: "reids-first-movie",
    title: "Reid's First Movie",
    people: ["reid", "drew"],
    years: [2003, 2004],
    description: "The Man, The Myth, The... Ice Cream Cone! A curious, happy baby boy.",
    videoUrl: "https://drive.google.com/file/d/1sHFLYCcT8CFLN2vrdogPkbQSByzZeBHC/view?usp=sharing",
    thumbnailUrl: "https://drive.google.com/file/d/1IBVuFINCV7RVvkkUwppGglsaA389NysR/view?usp=sharing"
  },
  {
    id: "reids-second-movie",
    title: "Reid's Second Movie",
    people: ["reid", "drew"],
    years: [2004, 2005],
    description: "Ah.. 2004, the year we discovered John Deere, Cows, and how to walk in style.",
    videoUrl: "https://drive.google.com/file/d/1eUTK-qzM23riKBGdqQ4oWSPqeEJ2qbDG/view?usp=sharing",
    thumbnailUrl: ""
  },
  {
    id: "reids-third-movie",
    title: "Reid's Third Movie",
    people: ["reid", "drew", "bryan"],
    years: [2005, 2006],
    description: "WARNING: Nakey Baby! Let's see what all the hype about s'mores is about, and why tractors are literally the coolest thing ever.",
    videoUrl: "https://drive.google.com/file/d/1wsVaKLAey-wTaSy1W15UmnHuaLi352eD/view?usp=sharing",
    thumbnailUrl: ""
  },
  {
    id: "reids-fourth-movie",
    title: "Reid's Fourth Movie",
    people: ["reid", "drew", "bryan"],
    years: [2006, 2007],
    description: "The chicken man! Also, the Kangaroo man, the money man, and the infamous \"cool man\".",
    videoUrl: "https://drive.google.com/file/d/1jdhzOhPXVFL1LIdowjN3jp4cSTc_VqP3/view?usp=sharing",
    thumbnailUrl: ""
  },
  {
    id: "reids-rock-n-roll-movie",
    title: "Reid's Rock N Roll Movie",
    people: ["reid", "drew", "elsie", "bryan"],
    years: [2006, 2007],
    description: "The tenacious trio! Also, who knew Reid was a dancing star? Check out this cool guy's vibes.",
    videoUrl: "https://drive.google.com/file/d/1sSUIuAJvBzjA8hIPRxiY2Rz3QVmv8iGu/view?usp=sharing",
    thumbnailUrl: ""
  },
  {
    id: "bryans-first-movie",
    title: "Bryan's First Movie",
    people: ["bryan"],
    years: [1992, 1993],
    description: "The boy who started it all. A lover of cats, grandma, and of course, the coolest video games!",
    videoUrl: "https://drive.google.com/file/d/1zPP4NnbYUSagfpjgIHTKk5tCH4AqH2n6/view?usp=sharing",
    thumbnailUrl: ""
  },
  {
    id: "bryans-tenth-movie",
    title: "Bryan's Tenth Movie",
    people: ["bryan", "drew", "reid"],
    years: [2001, 2002],
    description: "A Karate master, a rocket scientist, and a real thrill-seeker!",
    videoUrl: "https://drive.google.com/file/d/1v_sm6YvRwAR8c6SIt9jtK15SY149GrVn/view?usp=sharing",
    thumbnailUrl: ""
  },
  {
    id: "bryan-back-to-the-future",
    title: "Bryan: Back To The Future",
    people: ["bryan"],
    years: [1992, 1993, 1994],
    description: "This one is truly special. It goes back to the beginning!",
    videoUrl: "https://drive.google.com/file/d/1UAct262MH8XJ157iONithKLoEg4UkJ3y/view?usp=sharing",
    thumbnailUrl: ""
  },
  {
    id: "grandma-loveys-movie",
    title: "Grandma Lovey's Movie",
    people: ["lovey", "wally"],
    years: [],
    description: "Let's journey back to early days of the Olson family together with a heartwarming history of Grandma Lovey! It's a great love story.",
    videoUrl: "https://drive.google.com/file/d/12B60pDSf4Qu-aukAcUE1ZnWBHdjAIIMA/view?usp=sharing",
    thumbnailUrl: ""
  },
  {
    id: "grandpa-wallys-movie",
    title: "Grandpa Wally's Movie",
    people: ["lovey", "wally"],
    years: [],
    description: "Let's journey back to early days of the Olson family together with a heartwarming history of Grandpa Wally! It's a great love story.",
    videoUrl: "https://drive.google.com/file/d/1MABN4Io5x_NgnLwjBMtHoLL8j7Uxm_0h/view?usp=sharing",
    thumbnailUrl: ""
  }
];

// ==========================================================================
// Google Drive & Video URL Parser
// ==========================================================================
// Converts Google Drive share links into:
// - embedUrl        : https://drive.google.com/file/d/<FILE_ID>/preview (reliable full-screen streaming)
// - autoThumbnailUrl: https://drive.google.com/thumbnail?id=<FILE_ID>&sz=w1000
function parseVideoUrl(url) {
  if (!url) {
    return { isGoogleDrive: false, streamUrl: "", embedUrl: "", autoThumbnailUrl: "", directUrl: "" };
  }

  const driveRegexes = [
    /\/file\/d\/([a-zA-Z0-9_-]+)/,
    /[?&]id=([a-zA-Z0-9_-]+)/,
    /\/d\/([a-zA-Z0-9_-]+)/
  ];

  for (const regex of driveRegexes) {
    const match = url.match(regex);
    if (match && match[1]) {
      const fileId = match[1];
      return {
        isGoogleDrive: true,
        fileId,
        embedUrl: `https://drive.google.com/file/d/${fileId}/preview`,
        autoThumbnailUrl: `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`,
        directUrl: url
      };
    }
  }

  return {
    isGoogleDrive: false,
    streamUrl: url,
    embedUrl: "",
    autoThumbnailUrl: "",
    directUrl: url
  };
}

// Converts a Google Drive image share link into a direct embeddable image URL
function parseThumbnailUrl(url, fallbackUrl = "") {
  if (!url) return fallbackUrl;
  const parsed = parseVideoUrl(url);
  if (parsed.isGoogleDrive && parsed.autoThumbnailUrl) {
    return parsed.autoThumbnailUrl;
  }
  return url;
}

// Helpers to normalize single, comma-separated, or array people/years
function normalizePeopleList(raw) {
  const list = Array.isArray(raw)
    ? raw
    : typeof raw === "string"
      ? raw.split(",")
      : [];
  const cleaned = [...new Set(
    list
      .map((p) => String(p).trim().toLowerCase())
      .filter((p) => p && childrenConfig[p])
  )];
  return cleaned.length > 0 ? cleaned : ["family"];
}

function normalizeYearsList(raw) {
  const list = Array.isArray(raw)
    ? raw
    : typeof raw === "string"
      ? raw.split(",")
      : raw != null
        ? [raw]
        : [];
  return [...new Set(
    list
      .map((y) => parseInt(String(y).trim(), 10))
      .filter((y) => !Number.isNaN(y))
  )].sort((a, b) => a - b);
}

function formatYearLabel(years) {
  if (!years || years.length === 0) return "Classic";
  if (years.length === 1) return String(years[0]);
  const isContiguous = years.every((y, idx) => idx === 0 || y === years[idx - 1] + 1);
  return isContiguous ? `${years[0]}–${years[years.length - 1]}` : years.join(", ");
}

function formatPeopleShortLabel(peopleKeys) {
  const names = peopleKeys.map((key) => childrenConfig[key].name);
  if (names.length <= 2) return names.join(", ");
  return `${names[0]}, ${names[1]} +${names.length - 2}`;
}

// Compile raw entries into normalized movie objects
const movieData = rawMovieEntries.map((entry, index) => {
  const peopleKeys = normalizePeopleList(entry.people ?? entry.person ?? entry.childKey);
  const primaryKey = peopleKeys[0];
  const primaryPerson = childrenConfig[primaryKey] || childrenConfig.family;
  const years = normalizeYearsList(entry.years ?? entry.year);
  const yearLabel = formatYearLabel(years);
  const parsed = parseVideoUrl(entry.videoUrl);

  return {
    id: entry.id || `${primaryKey}-${years[0]}-${index + 1}`,
    title: entry.title || `${primaryPerson.name} Home Movie (${yearLabel})`,
    childKey: primaryKey,
    childName: primaryPerson.name,
    peopleKeys,
    peopleNames: peopleKeys.map((key) => childrenConfig[key].name),
    peopleShortLabel: formatPeopleShortLabel(peopleKeys),
    year: years[0],
    years,
    yearLabel,
    description: entry.description || "A treasured Olson family home video preserved from DVD.",
    videoUrl: entry.videoUrl || "",
    thumbnailUrl: parseThumbnailUrl(entry.thumbnailUrl, parsed.autoThumbnailUrl || ""),
    thumbnailEmoji: primaryPerson.icon,
    parsedMedia: parsed
  };
});

// ==========================================================================
// 3. Application State
// ==========================================================================
const state = {
  currentTab: "archive",
  filters: {
    search: "",
    people: [], // empty array = All people; otherwise AND-matches all selected keys
    year: "all"
  },
  activeMovie: null
};

// ==========================================================================
// 4. DOM Selectors
// ==========================================================================
const DOM = {
  body: document.body,
  brandHomeLink: document.getElementById("brand-home-link"),
  themeToggle: document.getElementById("theme-toggle"),
  tabButtons: document.querySelectorAll(".tab-btn"),
  tabViews: document.querySelectorAll(".tab-view"),

  // DVD Shelf View
  shelfHeading: document.getElementById("shelf-heading"),
  searchInput: document.getElementById("search-input"),
  clearSearchBtn: document.getElementById("clear-search"),
  childFilters: document.getElementById("child-filters"),
  yearFilter: document.getElementById("year-filter"),
  dvdShelfContainer: document.getElementById("dvd-shelf-container"),
  emptyState: document.getElementById("empty-state"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),
  activeFiltersSummary: document.getElementById("active-filters-summary"),

  // Movie Product Page View
  backToShelfBtn: document.getElementById("back-to-shelf-btn"),
  productBreadcrumb: document.getElementById("product-breadcrumb"),
  productThumbnailTrigger: document.getElementById("product-thumbnail-trigger"),
  productThumbnailFrame: document.getElementById("product-thumbnail-frame"),
  productThumbnailImg: document.getElementById("product-thumbnail-img"),
  productThumbnailFallback: document.getElementById("product-thumbnail-fallback"),
  productPeopleBadges: document.getElementById("product-people-badges"),
  productYearBadge: document.getElementById("product-year-badge"),
  productTitle: document.getElementById("product-title"),
  productDescription: document.getElementById("product-description"),
  productWatchBtn: document.getElementById("product-watch-btn"),
  relatedShelfSection: document.getElementById("related-shelf-section"),
  relatedShelfHeading: document.getElementById("related-shelf-heading"),
  relatedShelfContainer: document.getElementById("related-shelf-container"),

  // Guestbook Comments
  commentsList: document.getElementById("product-comments-list"),
  commentForm: document.getElementById("comment-form"),
  commentAuthorInput: document.getElementById("comment-author"),
  commentTextInput: document.getElementById("comment-text"),

  // Full-Screen Cinema Player Dialog
  fullscreenModal: document.getElementById("fullscreen-player-modal"),
  fullscreenPlayerTitle: document.getElementById("fullscreen-player-title"),
  fullscreenCloseBtn: document.getElementById("fullscreen-close-btn"),
  fullscreenIframe: document.getElementById("fullscreen-iframe"),
  fullscreenVideo: document.getElementById("fullscreen-video"),

  // Welcome Modal
  welcomeModal: document.getElementById("welcome-modal"),
  welcomeCloseX: document.getElementById("welcome-close-x"),
  reopenWelcomeBtn: document.getElementById("reopen-welcome-btn"),

  // Footer Links
  footerLinks: document.querySelectorAll(".cabin-footer a")
};

// ==========================================================================
// Cabin SVG Artwork Helper (Used when no thumbnail image is available)
// ==========================================================================
function buildCabinArtworkSVG(movie) {
  return `
    <svg class="dvd-cover-svg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHTML(movie.title)} cover artwork">
      <rect width="400" height="300" fill="var(--theme-${movie.childKey}-secondary)"/>
      <path d="M120,220 L120,170 L280,170 L280,220 Z" fill="#5d4037" stroke="#3e2723" stroke-width="3"/>
      <polygon points="100,170 200,100 300,170" fill="#a82043" stroke="#3e2723" stroke-width="3"/>
      <rect x="180" y="180" width="40" height="40" fill="#ebdcb9" stroke="#3e2723" stroke-width="2"/>
      <line x1="200" y1="180" x2="200" y2="220" stroke="#3e2723" stroke-width="2"/>
      <line x1="180" y1="200" x2="220" y2="200" stroke="#3e2723" stroke-width="2"/>
      <polygon points="60,240 30,190 90,190" fill="#2c5c42"/>
      <polygon points="60,200 40,160 80,160" fill="#2c5c42"/>
      <polygon points="340,240 310,180 370,180" fill="#2c5c42"/>
      <polygon points="340,190 320,140 360,140" fill="#2c5c42"/>
      <rect x="55" y="240" width="10" height="20" fill="#3e2723"/>
      <rect x="335" y="240" width="10" height="20" fill="#3e2723"/>
      <rect y="250" width="400" height="50" fill="#d3c7a9" opacity="0.6"/>
      <text x="200" y="54" font-family="'Lora', Georgia, serif" font-weight="bold" font-size="22" fill="var(--theme-${movie.childKey}-primary)" text-anchor="middle">
        ${movie.thumbnailEmoji} ${escapeHTML(movie.yearLabel)}
      </text>
    </svg>
  `;
}

// ==========================================================================
// Event Listeners Initialization
// ==========================================================================
function initEventListeners() {
  // Theme Toggle Button
  DOM.themeToggle.addEventListener("click", toggleTheme);

  // Monitor OS prefers-color-scheme changes
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!localStorage.getItem("color-scheme")) {
      const newTheme = e.matches ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", newTheme);
      updateThemeToggleButton(newTheme);
    }
  });

  // Brand Home Link -> DVD Shelf
  if (DOM.brandHomeLink) {
    DOM.brandHomeLink.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab("archive", { focusTarget: DOM.shelfHeading });
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Top Navigation Tabs
  DOM.tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab);
    });
  });

  // Footer Navigation Links
  DOM.footerLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab(link.dataset.link);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Search Input
  DOM.searchInput.addEventListener("input", (e) => {
    const val = e.target.value;
    DOM.clearSearchBtn.hidden = val.trim() === "";
    updateFilter("search", val);
  });

  DOM.clearSearchBtn.addEventListener("click", () => {
    DOM.searchInput.value = "";
    DOM.clearSearchBtn.hidden = true;
    updateFilter("search", "");
    DOM.searchInput.focus();
  });

  // Person Filter Pills (Multi-select toggle)
  DOM.childFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    togglePersonFilter(btn.dataset.filter);
  });

  // Year Filter Dropdown
  DOM.yearFilter.addEventListener("change", (e) => {
    updateFilter("year", e.target.value);
  });

  // Reset Filters Button
  DOM.resetFiltersBtn.addEventListener("click", resetAllFilters);

  // Welcome Modal Controls
  if (DOM.welcomeCloseX && DOM.welcomeModal) {
    DOM.welcomeCloseX.addEventListener("click", () => {
      DOM.welcomeModal.close();
    });

    // Progressive light-dismiss fallback for browsers without closedby="any" (e.g., Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      DOM.welcomeModal.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e, DOM.welcomeModal);
      });
      DOM.welcomeModal.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e, DOM.welcomeModal)) {
          DOM.welcomeModal.close();
        }
      });
    }
  }

  if (DOM.reopenWelcomeBtn && DOM.welcomeModal) {
    DOM.reopenWelcomeBtn.addEventListener("click", () => {
      openWelcomeModal();
    });
  }

  // Product Page Navigation & Full-Screen Triggers
  DOM.backToShelfBtn.addEventListener("click", () => {
    switchTab("archive", { focusTarget: DOM.shelfHeading });
  });

  DOM.productThumbnailTrigger.addEventListener("click", () => {
    if (state.activeMovie) openFullscreenPlayer(state.activeMovie);
  });

  attach3dTiltInteraction(DOM.productThumbnailTrigger, DOM.productThumbnailFrame, 6);

  DOM.productWatchBtn.addEventListener("click", () => {
    if (state.activeMovie) openFullscreenPlayer(state.activeMovie);
  });

  // Full-Screen Dialog Controls & Native Close Teardown (handles Esc + Close button)
  DOM.fullscreenCloseBtn.addEventListener("click", () => {
    DOM.fullscreenModal.close();
  });

  DOM.fullscreenModal.addEventListener("close", teardownFullscreenPlayer);

  // Re-chunk DVD shelves cleanly when crossing mobile/desktop breakpoint (2 vs 4 per shelf)
  window.matchMedia("(max-width: 767px)").addEventListener("change", () => {
    renderDvdShelf();
    if (state.currentTab === "movie" && state.activeMovie) {
      renderRelatedShelf(state.activeMovie);
    }
  });

  // Guestbook Comment Form
  DOM.commentForm.addEventListener("submit", handleCommentSubmit);
}

function syncPersonFilterButtons() {
  const selected = state.filters.people;
  DOM.childFilters.querySelectorAll(".filter-btn").forEach((btn) => {
    const key = btn.dataset.filter;
    const isActive = key === "all" ? selected.length === 0 : selected.includes(key);
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function openWelcomeModal() {
  if (DOM.welcomeModal && !DOM.welcomeModal.open) {
    DOM.welcomeModal.showModal();
  }
}

// ==========================================================================
// Theme (Light/Dark Mode) Handler
// ==========================================================================
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("color-scheme", newTheme);
  updateThemeToggleButton(newTheme);
}

function updateThemeToggleButton(theme) {
  const iconSpan = DOM.themeToggle.querySelector(".toggle-icon");
  if (theme === "dark") {
    iconSpan.textContent = "🌙";
    DOM.themeToggle.setAttribute("aria-label", "Switch to light mode");
  } else {
    iconSpan.textContent = "💡";
    DOM.themeToggle.setAttribute("aria-label", "Switch to dark mode");
  }
}

// ==========================================================================
// SPA View Controller & Router (#dashboard, #archive, #movie/<id>)
// ==========================================================================
function setActiveView(viewId, activeTabNavId) {
  state.currentTab = viewId;

  DOM.tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === activeTabNavId);
  });

  DOM.tabViews.forEach((view) => {
    view.classList.toggle("active", view.id === `view-${viewId}`);
  });
}

function runWithViewTransition(updateDomFn, focusTarget, cleanupFn) {
  if (!document.startViewTransition) {
    updateDomFn();
    if (focusTarget) focusTarget.focus();
    if (cleanupFn) cleanupFn();
    return;
  }

  const transition = document.startViewTransition(() => {
    updateDomFn();
  });

  transition.finished.finally(() => {
    if (focusTarget) focusTarget.focus();
    if (cleanupFn) cleanupFn();
  });
}

function switchTab(tabId, options = {}) {
  const { skipHistory = false, focusTarget = null } = options;

  runWithViewTransition(
    () => {
      setActiveView(tabId, tabId);
      if (tabId === "archive") {
        if (state.filters.people.length === 1) {
          DOM.body.setAttribute("data-active-theme", state.filters.people[0]);
        } else {
          DOM.body.removeAttribute("data-active-theme");
        }
        renderDvdShelf();
      } else {
        DOM.body.removeAttribute("data-active-theme");
      }
    },
    focusTarget,
    cleanupTransitionMarkers
  );

  if (!skipHistory) {
    const targetHash = `#${tabId}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }
  }
}

function cleanupTransitionMarkers() {
  document.querySelectorAll(".transition-source").forEach((el) => el.classList.remove("transition-source"));
  DOM.productThumbnailFrame.classList.remove("transition-target");
}

function handleRouteFromHash() {
  const rawHash = window.location.hash.replace(/^#/, "");

  if (rawHash.startsWith("movie/")) {
    const movieId = decodeURIComponent(rawHash.slice("movie/".length));
    const found = movieData.find((m) => m.id === movieId);
    if (found) {
      openMoviePage(found.id, { skipHistory: true });
      return;
    }
    // Fallback to shelf if movie ID is unknown
    switchTab("archive", { skipHistory: true });
    return;
  }

  // Default route is always the DVD Shelf
  switchTab("archive", { skipHistory: true });
}

window.addEventListener("hashchange", handleRouteFromHash);

// ==========================================================================
// Filtering State Machine (Search + Person + Year)
// ==========================================================================
function populatePersonFilters() {
  const presentKeys = [...new Set(movieData.flatMap((m) => m.peopleKeys))];
  // Keep natural order defined in childrenConfig
  const orderedKeys = Object.keys(childrenConfig).filter((k) => presentKeys.includes(k));

  DOM.childFilters.innerHTML = `<button class="filter-btn active" data-filter="all" aria-pressed="true">All</button>`;
  orderedKeys.forEach((key) => {
    const person = childrenConfig[key];
    const btn = document.createElement("button");
    btn.className = "filter-btn";
    btn.dataset.filter = key;
    btn.setAttribute("aria-pressed", "false");
    btn.style.setProperty("--pill-accent", `var(--theme-${key}-primary)`);
    btn.textContent = `${person.icon} ${person.name}`;
    DOM.childFilters.appendChild(btn);
  });
}

function togglePersonFilter(personKey) {
  if (personKey === "all") {
    state.filters.people = [];
  } else {
    const idx = state.filters.people.indexOf(personKey);
    if (idx >= 0) {
      state.filters.people.splice(idx, 1);
    } else {
      state.filters.people.push(personKey);
    }
  }

  if (state.filters.people.length === 1) {
    DOM.body.setAttribute("data-active-theme", state.filters.people[0]);
  } else {
    DOM.body.removeAttribute("data-active-theme");
  }

  syncPersonFilterButtons();
  renderDvdShelf();
}

function populateYearFilter() {
  const uniqueYears = [...new Set(movieData.flatMap((m) => m.years))].sort((a, b) => a - b);
  DOM.yearFilter.innerHTML = `<option value="all">All Years</option>`;
  uniqueYears.forEach((yr) => {
    const option = document.createElement("option");
    option.value = String(yr);
    option.textContent = String(yr);
    DOM.yearFilter.appendChild(option);
  });
}

function updateFilter(filterType, value) {
  state.filters[filterType] = value;
  renderDvdShelf();
}

function resetAllFilters() {
  state.filters.search = "";
  state.filters.people = [];
  state.filters.year = "all";
  DOM.body.removeAttribute("data-active-theme");

  DOM.searchInput.value = "";
  DOM.clearSearchBtn.hidden = true;
  DOM.yearFilter.value = "all";
  syncPersonFilterButtons();

  renderDvdShelf();
}

function getFilteredData() {
  return movieData.filter((movie) => {
    if (state.filters.search) {
      const query = state.filters.search.toLowerCase();
      const matchTitle = movie.title.toLowerCase().includes(query);
      const matchYear = movie.years.some((yr) => String(yr).includes(query)) || movie.yearLabel.includes(query);
      const matchDesc = movie.description.toLowerCase().includes(query);
      const matchPerson = movie.peopleNames.some((name) => name.toLowerCase().includes(query));
      if (!matchTitle && !matchYear && !matchDesc && !matchPerson) {
        return false;
      }
    }

    if (state.filters.people.length > 0) {
      const hasAllSelected = state.filters.people.every((key) => movie.peopleKeys.includes(key));
      if (!hasAllSelected) return false;
    }

    if (state.filters.year !== "all" && !movie.years.includes(parseInt(state.filters.year, 10))) {
      return false;
    }

    return true;
  });
}

// ==========================================================================
// 3D Digital DVD Shelf Renderer
// ==========================================================================
function createDvdCaseHTML(movie, index = 0) {
  const safeTitle = escapeHTML(movie.title);
  const safePeople = escapeHTML(movie.peopleShortLabel);
  const safeYear = escapeHTML(movie.yearLabel);
  const artworkMarkup = movie.thumbnailUrl
    ? `<img class="dvd-cover-img" src="${escapeHTML(movie.thumbnailUrl)}" alt="${safeTitle}" loading="lazy" data-fallback-id="${escapeHTML(movie.id)}">`
    : buildCabinArtworkSVG(movie);

  return `
    <button type="button" class="dvd-case-btn" data-id="${escapeHTML(movie.id)}"
      style="--case-accent: var(--theme-${movie.childKey}-primary); --case-index: ${index};"
      aria-label="Open ${safeTitle} (${safeYear})">
      <div class="dvd-case">
        <div class="dvd-disc" aria-hidden="true"></div>
        <div class="dvd-spine" aria-hidden="true">
          <span class="dvd-spine-text">${safeTitle} • ${safeYear}</span>
        </div>
        <div class="dvd-cover">
          <div class="dvd-top-band">
            <span>DVD VIDEO</span>
            <span class="dvd-year-pill">${safeYear}</span>
          </div>
          <div class="dvd-cover-art">
            ${artworkMarkup}
          </div>
          <div class="dvd-cover-footer">
            <span class="dvd-cover-person">${movie.thumbnailEmoji} ${safePeople}</span>
            <div class="dvd-cover-title">${safeTitle}</div>
          </div>
        </div>
      </div>
      <div class="dvd-shelf-shadow" aria-hidden="true"></div>
    </button>
  `;
}

function attachCoverFallbackHandlers(container) {
  container.querySelectorAll(".dvd-cover-img").forEach((img) => {
    img.addEventListener("error", () => {
      const movieId = img.dataset.fallbackId;
      const movie = movieData.find((m) => m.id === movieId);
      if (movie && img.parentElement) {
        img.parentElement.innerHTML = buildCabinArtworkSVG(movie);
      }
    });
  });
}

function attach3dTiltInteraction(triggerEl, targetEl, maxDegrees = 12) {
  if (!triggerEl || !targetEl) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  triggerEl.addEventListener("pointermove", (e) => {
    if (reducedMotion.matches) return;
    const rect = triggerEl.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const tiltY = ((x - 0.5) * maxDegrees * 2).toFixed(2);
    const tiltX = ((0.5 - y) * maxDegrees * 1.4).toFixed(2);
    const sheenAngle = Math.round(95 + x * 45);

    targetEl.style.setProperty("--tilt-y", `${tiltY}deg`);
    targetEl.style.setProperty("--tilt-x", `${tiltX}deg`);
    targetEl.style.setProperty("--sheen-angle", `${sheenAngle}deg`);
  });

  triggerEl.addEventListener("pointerleave", () => {
    targetEl.style.removeProperty("--tilt-y");
    targetEl.style.removeProperty("--tilt-x");
    targetEl.style.removeProperty("--sheen-angle");
  });
}

function bindDvdCaseClicks(container) {
  container.querySelectorAll(".dvd-case-btn").forEach((btn) => {
    const caseEl = btn.querySelector(".dvd-case");
    attach3dTiltInteraction(btn, caseEl, 11);

    btn.addEventListener("click", () => {
      const movieId = btn.dataset.id;
      const coverEl = btn.querySelector(".dvd-cover");
      openMoviePage(movieId, { sourceEl: coverEl });
    });
  });
}

function getItemsPerShelf() {
  return window.matchMedia("(max-width: 767px)").matches ? 2 : 4;
}

function renderShelfUnitsInto(container, movies, itemsPerShelf = getItemsPerShelf()) {
  container.innerHTML = "";

  for (let i = 0; i < movies.length; i += itemsPerShelf) {
    const rowMovies = movies.slice(i, i + itemsPerShelf);
    const shelfUnit = document.createElement("div");
    shelfUnit.className = "dvd-shelf-unit";
    shelfUnit.innerHTML = `
      <div class="dvd-shelf-row">
        ${rowMovies.map((movie, idx) => createDvdCaseHTML(movie, i + idx)).join("")}
      </div>
      <div class="wood-shelf-plank" aria-hidden="true"></div>
    `;
    container.appendChild(shelfUnit);
  }

  attachCoverFallbackHandlers(container);
  bindDvdCaseClicks(container);
}

function renderDvdShelf() {
  const filtered = getFilteredData();
  const totalCount = movieData.length;
  const pluralTotal = totalCount === 1 ? "DVD" : "DVDs";
  const pluralFiltered = filtered.length === 1 ? "DVD" : "DVDs";

  const isFiltered = state.filters.search || state.filters.people.length > 0 || state.filters.year !== "all";
  if (!isFiltered && filtered.length === totalCount) {
    DOM.activeFiltersSummary.textContent = `Showing all ${totalCount} ${pluralTotal} on the cabin shelf`;
  } else {
    const parts = [];
    if (state.filters.people.length > 0) {
      const names = state.filters.people.map((k) => childrenConfig[k].name);
      const joined = names.length > 1
        ? `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}`
        : names[0];
      parts.push(`featuring ${joined}`);
    }
    if (state.filters.year !== "all") {
      parts.push(`from ${state.filters.year}`);
    }
    if (state.filters.search) {
      parts.push(`matching "${state.filters.search}"`);
    }
    const detail = parts.length > 0 ? ` (${parts.join(", ")})` : "";
    DOM.activeFiltersSummary.textContent = `Showing ${filtered.length} ${pluralFiltered} of ${totalCount}${detail}`;
  }

  if (filtered.length === 0) {
    DOM.dvdShelfContainer.innerHTML = "";
    DOM.dvdShelfContainer.hidden = true;
    DOM.emptyState.hidden = false;
    return;
  }

  DOM.dvdShelfContainer.hidden = false;
  DOM.emptyState.hidden = true;
  renderShelfUnitsInto(DOM.dvdShelfContainer, filtered, getItemsPerShelf());
}

// ==========================================================================
// Dedicated Movie Product Page Controller
// ==========================================================================
function openMoviePage(movieId, options = {}) {
  const { skipHistory = false, sourceEl = null } = options;
  const movie = movieData.find((m) => m.id === movieId);
  if (!movie) return;

  state.activeMovie = movie;
  const person = childrenConfig[movie.childKey] || childrenConfig.family;

  // Prepare shared element view transition if coming from a clicked DVD cover
  cleanupTransitionMarkers();
  if (sourceEl) {
    sourceEl.classList.add("transition-source");
    DOM.productThumbnailFrame.classList.add("transition-target");
  }

  const updateProductDom = () => {
    setActiveView("movie", "archive");
    DOM.body.setAttribute("data-active-theme", movie.childKey);

    DOM.productBreadcrumb.textContent = `DVD Shelf / ${movie.peopleNames.join(", ")} / ${movie.yearLabel}`;
    DOM.productTitle.textContent = movie.title;
    DOM.productDescription.textContent = movie.description;
    DOM.productPeopleBadges.innerHTML = movie.peopleKeys
      .map((key) => {
        const p = childrenConfig[key];
        return `<span class="child-badge" style="background-color: ${p.color};">${p.icon} ${escapeHTML(p.name)}</span>`;
      })
      .join("");
    DOM.productYearBadge.textContent = movie.years.length === 0
      ? "Classic Archive"
      : movie.years.length > 1
        ? `Years ${movie.yearLabel}`
        : `Year ${movie.yearLabel}`;

    // Configure thumbnail image with graceful SVG cabin artwork fallback
    DOM.productThumbnailFallback.innerHTML = buildCabinArtworkSVG(movie);
    if (movie.thumbnailUrl) {
      DOM.productThumbnailImg.hidden = false;
      DOM.productThumbnailFallback.hidden = true;
      DOM.productThumbnailImg.alt = `${movie.title} thumbnail`;
      DOM.productThumbnailImg.src = movie.thumbnailUrl;
      DOM.productThumbnailImg.onerror = () => {
        DOM.productThumbnailImg.hidden = true;
        DOM.productThumbnailFallback.hidden = false;
      };
    } else {
      DOM.productThumbnailImg.hidden = true;
      DOM.productThumbnailImg.removeAttribute("src");
      DOM.productThumbnailFallback.hidden = false;
    }

    renderCommentsList(movie.id);
    renderRelatedShelf(movie);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  runWithViewTransition(updateProductDom, DOM.productTitle, cleanupTransitionMarkers);

  if (!skipHistory) {
    const targetHash = `#movie/${encodeURIComponent(movie.id)}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }
  }
}

function renderRelatedShelf(currentMovie) {
  const others = movieData.filter((m) => m.id !== currentMovie.id);
  if (others.length === 0) {
    DOM.relatedShelfSection.hidden = true;
    DOM.relatedShelfContainer.innerHTML = "";
    return;
  }

  // Prioritize overlapping people or years, up to 4 DVDs
  const sortedOthers = [...others].sort((a, b) => {
    const peopleOverlapA = a.peopleKeys.filter((k) => currentMovie.peopleKeys.includes(k)).length;
    const peopleOverlapB = b.peopleKeys.filter((k) => currentMovie.peopleKeys.includes(k)).length;
    const yearOverlapA = a.years.filter((y) => currentMovie.years.includes(y)).length;
    const yearOverlapB = b.years.filter((y) => currentMovie.years.includes(y)).length;
    return (peopleOverlapB * 2 + yearOverlapB) - (peopleOverlapA * 2 + yearOverlapA);
  }).slice(0, 4);

  DOM.relatedShelfSection.hidden = false;
  DOM.relatedShelfHeading.textContent = "📀 More DVDs on the Shelf";
  renderShelfUnitsInto(DOM.relatedShelfContainer, sortedOthers, getItemsPerShelf());
}

// ==========================================================================
// Full-Screen Cinema Player (<dialog> + Native Fullscreen API)
// ==========================================================================
function openFullscreenPlayer(movie) {
  const media = movie.parsedMedia;
  DOM.fullscreenPlayerTitle.textContent = `${movie.title} (${movie.yearLabel})`;

  if (media.isGoogleDrive && media.embedUrl) {
    DOM.fullscreenVideo.hidden = true;
    DOM.fullscreenVideo.pause();
    DOM.fullscreenVideo.removeAttribute("src");

    DOM.fullscreenIframe.hidden = false;
    DOM.fullscreenIframe.title = `${movie.title} video player`;
    DOM.fullscreenIframe.src = media.embedUrl;
  } else {
    DOM.fullscreenIframe.hidden = true;
    DOM.fullscreenIframe.src = "";

    DOM.fullscreenVideo.hidden = false;
    DOM.fullscreenVideo.src = media.streamUrl;
    DOM.fullscreenVideo.load();
    DOM.fullscreenVideo.play().catch(() => {});
  }

  if (!DOM.fullscreenModal.open) {
    DOM.fullscreenModal.showModal();
  }

  // Attempt native browser Fullscreen API for true edge-to-edge theater mode
  if (DOM.fullscreenModal.requestFullscreen && !document.fullscreenElement) {
    DOM.fullscreenModal.requestFullscreen().catch(() => {
      // Graceful fallback: the 100vw x 100vh modal dialog still fills the entire browser window
    });
  }
}

function teardownFullscreenPlayer() {
  DOM.fullscreenIframe.src = "";
  DOM.fullscreenIframe.hidden = true;

  DOM.fullscreenVideo.pause();
  DOM.fullscreenVideo.removeAttribute("src");
  DOM.fullscreenVideo.hidden = true;

  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }
}

// ==========================================================================
// Family Guestbook & Comments Logic (Persisted locally via localStorage)
// ==========================================================================
function getComments(videoId) {
  const store = localStorage.getItem(`comments-${videoId}`);
  return store ? JSON.parse(store) : [];
}

function saveComment(videoId, comment) {
  const comments = getComments(videoId);
  comments.push(comment);
  localStorage.setItem(`comments-${videoId}`, JSON.stringify(comments));
}

function renderCommentsList(videoId) {
  const comments = getComments(videoId);
  DOM.commentsList.innerHTML = "";

  if (comments.length === 0) {
    DOM.commentsList.innerHTML = `<p class="comment-item" style="font-style: italic; text-align: center; color: var(--text-muted);">No notes left yet. Be the first to share a memory!</p>`;
    return;
  }

  comments.forEach((c) => {
    const html = `
      <div class="comment-item">
        <div class="comment-meta">
          <span class="comment-author">${escapeHTML(c.author)}</span>
          <span class="comment-date">${escapeHTML(c.date)}</span>
        </div>
        <div class="comment-text">${escapeHTML(c.text)}</div>
      </div>
    `;
    DOM.commentsList.insertAdjacentHTML("beforeend", html);
  });

  DOM.commentsList.scrollTop = DOM.commentsList.scrollHeight;
}

function handleCommentSubmit(e) {
  e.preventDefault();
  if (!state.activeMovie) return;

  const author = DOM.commentAuthorInput.value.trim();
  const text = DOM.commentTextInput.value.trim();
  if (!author || !text) return;

  const newComment = {
    author,
    text,
    date: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
  };

  saveComment(state.activeMovie.id, newComment);
  renderCommentsList(state.activeMovie.id);

  DOM.commentTextInput.value = "";
  DOM.commentTextInput.focus();
}

function escapeHTML(str) {
  return String(str).replace(/[&<>'"]/g, (tag) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;"
  }[tag] || tag));
}

// ==========================================================================
// Initialization on Page Load
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initEventListeners();
  populatePersonFilters();
  populateYearFilter();

  const activeTheme = document.documentElement.getAttribute("data-theme") || "light";
  updateThemeToggleButton(activeTheme);

  renderDvdShelf();
  handleRouteFromHash();

  // Show the "How This Works" welcome modal on each load of the main DVD Shelf page
  const rawHash = window.location.hash.replace(/^#/, "");
  if (!rawHash.startsWith("movie/")) {
    requestAnimationFrame(() => openWelcomeModal());
  }
});
