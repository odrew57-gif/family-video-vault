// ==========================================================================
// Family Video Vault - Core Application JavaScript
// ==========================================================================

// 1. Children Configuration
const childrenConfig = {
  drew: { name: "Drew", icon: "🌲", themeClass: "drew-bg", textClass: "drew-text", color: "#2e6244" },
  bryan: { name: "Bryan", icon: "🍁", themeClass: "bryan-bg", textClass: "bryan-text", color: "#c2591f" },
  reid: { name: "Reid", icon: "⛵", themeClass: "reid-bg", textClass: "reid-text", color: "#1f648d" },
  elsie: { name: "Elsie", icon: "🍓", themeClass: "elsie-bg", textClass: "elsie-text", color: "#a82043" },
  alex: { name: "Alex", icon: "🐿️", themeClass: "alex-bg", textClass: "alex-text", color: "#d48806" },
  nate: { name: "Nate", icon: "🥾", themeClass: "nate-bg", textClass: "nate-text", color: "#0e7490" }
};

// 2. Birthday Movies Dataset (4 children * 12 years = 48 items)
// We use public sample mp4s for instant demonstration, alternating them.
const sampleVideos = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
];

// Helper to generate memory descriptions
const milestones = {
  1: "Taking first steps, playing with the smash cake, and surrounded by balloons in the living room.",
  2: "Running around the backyard, playing in the sandbox, and fascinated by the birthday candles.",
  3: "Splashing at the lake, riding a new tricycle, and singing along with family.",
  4: "Sledding in the snow, blowing bubbles, and showing off a favorite new toy train.",
  5: "First day of kindergarten prep, building a giant cabin out of blocks, and jumping on the trampoline.",
  6: "Riding a two-wheel bicycle with training wheels, eating birthday cupcakes, and playing with friends.",
  7: "Building a tree fort, catching a first sunfish at the lake, and blowing out seven candles.",
  8: "Cozy campfire story session, sleeping in a tent in the yard, and opening presents in flannel shirts.",
  9: "Learning to paddle the canoe, playing backyard kickball, and laughing at birthday jokes.",
  10: "Celebrating double digits with a giant water balloon fight, outdoor laser tag, and pizza on the deck.",
  11: "Exploring hiking trails, fishing with family, and a custom chocolate birthday cake.",
  12: "Tubing on the lake, showing off backyard soccer tricks, and celebrating at the cabin camp table."
};

// Master list of family movie raw entries.
// To add your own videos, simply add objects to the rawMovieEntries array below.
// Example:
// { childKey: "drew", age: 5, year: 2016, videoUrl: "https://drive.google.com/file/d/1A2B3C.../view", title: "Drew's 5th Birthday Hike", description: "Drew leads the hike up the trail." }
const rawMovieEntries = [
  // Custom uploaded/linked videos can be added here
];

// If no custom entries are defined, auto-populate with the 12 mock birthday movies for all 6 kids.
if (rawMovieEntries.length === 0) {
  const startYears = { drew: 2011, bryan: 2013, reid: 2015, elsie: 2016, alex: 2018, nate: 2020 };
  Object.keys(childrenConfig).forEach((childKey) => {
    for (let age = 1; age <= 12; age++) {
      rawMovieEntries.push({
        childKey: childKey,
        age: age,
        year: startYears[childKey] + (age - 1)
      });
    }
  });
}

// Compile raw movie entries into full dataset, filling in cozy defaults for mock files
const movieData = rawMovieEntries.map((entry, index) => {
  const child = childrenConfig[entry.childKey];
  if (!child) return null;
  const age = entry.age;
  const year = entry.year;
  const videoIndex = index % sampleVideos.length;

  return {
    id: entry.id || `${entry.childKey}-age-${age}`,
    title: entry.title || `${child.name}'s ${age}${getOrdinalSuffix(age)} Birthday`,
    childKey: entry.childKey,
    childName: child.name,
    age: age,
    year: year,
    videoUrl: entry.videoUrl || sampleVideos[videoIndex],
    description: entry.description || `A snapshot of ${child.name} celebrating their ${age}${getOrdinalSuffix(age)} birthday in Minnesota. ${milestones[age] || "Celebrating with family and friends at the cabin."} This birthday movie captures the laughter, the gifts, and the cozy memories.`,
    duration: entry.duration || `${1 + (videoIndex % 3)}:${15 + (age * 3)}`,
    thumbnailEmoji: child.icon
  };
}).filter(Boolean);

// Helper for birthday numbers (1st, 2nd, 3rd...)
function getOrdinalSuffix(i) {
  var j = i % 10, k = i % 100;
  if (j == 1 && k != 11) return "st";
  if (j == 2 && k != 12) return "nd";
  if (j == 3 && k != 13) return "rd";
  return "th";
}

// 3. Application State
const state = {
  currentTab: "dashboard",
  filters: {
    search: "",
    child: "all"
  },
  activeVideo: null
};

// 4. DOM Selectors
const DOM = {
  body: document.body,
  themeToggle: document.getElementById("theme-toggle"),
  tabButtons: document.querySelectorAll(".tab-btn"),
  tabViews: document.querySelectorAll(".tab-view"),
  
  // Dashboard
  profileCards: document.querySelectorAll(".profile-card"),
  
  // Archive View
  searchInput: document.getElementById("search-input"),
  clearSearchBtn: document.getElementById("clear-search"),
  childFilters: document.getElementById("child-filters"),
  videoGrid: document.getElementById("video-grid"),
  emptyState: document.getElementById("empty-state"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),
  activeFiltersSummary: document.getElementById("active-filters-summary"),
  

  // Modal Player Dialog
  videoModal: document.getElementById("video-modal"),
  modalCloseBtn: document.getElementById("modal-close"),
  modalVideo: document.getElementById("modal-video"),
  videoErrorOverlay: document.getElementById("video-error"),
  videoDirectLink: document.getElementById("video-direct-link"),
  modalTitle: document.getElementById("modal-title"),
  modalDescription: document.getElementById("modal-description"),
  modalChildBadge: document.getElementById("modal-child-badge"),
  modalAgeBadge: document.getElementById("modal-age-badge"),
  modalYearBadge: document.getElementById("modal-year-badge"),
  
  // Guestbook Comments
  commentsList: document.getElementById("modal-comments-list"),
  commentForm: document.getElementById("comment-form"),
  commentAuthorInput: document.getElementById("comment-author"),
  commentTextInput: document.getElementById("comment-text"),
  
  // Footer Links
  footerLinks: document.querySelectorAll(".cabin-footer a")
};

// ==========================================================================
// Google Drive Stream URL Parser
// ==========================================================================
// Converts standard Google Drive sharing links into direct streamable links.
// Example: https://drive.google.com/file/d/1A2B3C4D/view?usp=sharing
// Converts to: https://docs.google.com/uc?export=download&id=1A2B3C4D
function parseVideoUrl(url) {
  if (!url) return "";
  
  // If it's a standard direct mp4 link, keep it
  if (url.endsWith(".mp4") || url.includes("commondatastorage.googleapis.com")) {
    return { streamUrl: url, isGoogleDrive: false };
  }

  // Regex to match Google Drive sharing url formats
  const driveRegexes = [
    /\/file\/d\/([a-zA-Z0-9_-]+)\//,
    /id=([a-zA-Z0-9_-]+)/,
    /open\?id=([a-zA-Z0-9_-]+)/,
    /\/d\/([a-zA-Z0-9_-]+)/
  ];

  for (let regex of driveRegexes) {
    const match = url.match(regex);
    if (match && match[1]) {
      const fileId = match[1];
      return {
        streamUrl: `https://docs.google.com/uc?export=download&id=${fileId}`,
        isGoogleDrive: true,
        fileId: fileId,
        directUrl: url
      };
    }
  }

  // Fallback
  return { streamUrl: url, isGoogleDrive: false };
}

// ==========================================================================
// Event Listeners Initialization
// ==========================================================================
function initEventListeners() {
  // Theme Toggle Button
  DOM.themeToggle.addEventListener("click", toggleTheme);
  
  // Monitor OS prefers-color-scheme theme changes
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!localStorage.getItem("color-scheme")) {
      const newTheme = e.matches ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", newTheme);
      updateThemeToggleButton(newTheme);
    }
  });

  // Tab Buttons
  DOM.tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab);
    });
  });

  // Footer Navigation Links
  DOM.footerLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab(link.dataset.link);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Dashboard Child Profiles
  DOM.profileCards.forEach(card => {
    card.addEventListener("click", () => {
      const childKey = card.dataset.child;
      // Pre-filter archive view to this child
      updateFilter("child", childKey);
      
      // Update the active state in UI filter buttons
      document.querySelectorAll("#child-filters .filter-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === childKey);
      });
      
      switchTab("archive");
    });
  });

  // Search Input Actions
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

  // Archive Filter Buttons
  DOM.childFilters.addEventListener("click", (e) => {
    if (e.target.classList.contains("filter-btn")) {
      DOM.childFilters.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
      e.target.classList.add("active");
      updateFilter("child", e.target.dataset.filter);
    }
  });

  // Reset Filters Button
  DOM.resetFiltersBtn.addEventListener("click", resetAllFilters);

  // Dialog Close Handlers
  DOM.modalCloseBtn.addEventListener("click", closeVideoModal);
  
  // Close dialog on clicking backdrop
  DOM.videoModal.addEventListener("click", (e) => {
    if (e.target === DOM.videoModal) {
      closeVideoModal();
    }
  });

  // Handle comment form submissions
  DOM.commentForm.addEventListener("submit", handleCommentSubmit);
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
// Tab & Page View Controller
// ==========================================================================
function switchTab(tabId) {
  state.currentTab = tabId;

  // Toggle button active classes
  DOM.tabButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });

  // Toggle view active classes
  DOM.tabViews.forEach(view => {
    view.classList.toggle("active", view.id === `view-${tabId}`);
  });

  // Custom setup tasks when changing tabs
  if (tabId === "archive") {
    renderVideoGrid();
  }

  // Update URL Hash to keep history state in sync
  window.history.pushState(null, "", `#${tabId}`);
}

// Handle browser history back/forward buttons
window.addEventListener("hashchange", () => {
  const hash = window.location.hash.replace("#", "");
  if (hash && ["dashboard", "archive"].includes(hash)) {
    switchTab(hash);
  }
});

// ==========================================================================
// Filtering State Machine
// ==========================================================================
function updateFilter(filterType, value) {
  state.filters[filterType] = value;
  
  // Set body theme dynamic attributes for custom child coloring
  if (filterType === "child") {
    DOM.body.setAttribute("data-active-theme", value);
  }

  renderVideoGrid();
}

function resetAllFilters() {
  state.filters.search = "";
  state.filters.child = "all";
  DOM.body.removeAttribute("data-active-theme");

  DOM.searchInput.value = "";
  DOM.clearSearchBtn.hidden = true;

  // Reset active classes on filter rows
  DOM.childFilters.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === "all");
  });

  renderVideoGrid();
}

// Filters logic for data subset selection
function getFilteredData() {
  return movieData.filter(movie => {
    // 1. Search Query Filter
    if (state.filters.search) {
      const query = state.filters.search.toLowerCase();
      const matchTitle = movie.title.toLowerCase().includes(query);
      const matchYear = movie.year.toString().includes(query);
      const matchDesc = movie.description.toLowerCase().includes(query);
      const matchChild = movie.childName.toLowerCase().includes(query);
      
      if (!matchTitle && !matchYear && !matchDesc && !matchChild) {
        return false;
      }
    }

    // 2. Child Person Filter
    if (state.filters.child !== "all" && movie.childKey !== state.filters.child) {
      return false;
    }

    return true;
  });
}

// ==========================================================================
// DOM Renderers: Video Cards & Timeline Items
// ==========================================================================

// Build Polaroid HTML Cards
function createVideoCardHTML(movie) {
  const child = childrenConfig[movie.childKey];
  return `
    <article class="video-card" data-id="${movie.id}">
      <div class="card-thumbnail-container">
        <!-- Card SVG Forest Illustration/Placeholder -->
        <svg class="card-thumbnail" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
          <!-- Sky backdrop based on child style -->
          <rect width="400" height="300" fill="var(--theme-${movie.childKey}-secondary)"/>
          
          <!-- Minnesota Cabin Vector Detail -->
          <path d="M120,220 L120,170 L280,170 L280,220 Z" fill="#5d4037" stroke="#3e2723" stroke-width="3"/>
          <polygon points="100,170 200,100 300,170" fill="#a82043" stroke="#3e2723" stroke-width="3"/>
          <rect x="180" y="180" width="40" height="40" fill="#ebdcb9" stroke="#3e2723" stroke-width="2"/>
          <line x1="200" y1="180" x2="200" y2="220" stroke="#3e2723" stroke-width="2"/>
          <line x1="180" y1="200" x2="220" y2="200" stroke="#3e2723" stroke-width="2"/>
          
          <!-- Pine trees in foreground -->
          <polygon points="60,240 30,190 90,190" fill="#2c5c42"/>
          <polygon points="60,200 40,160 80,160" fill="#2c5c42"/>
          <polygon points="340,240 310,180 370,180" fill="#2c5c42"/>
          <polygon points="340,190 320,140 360,140" fill="#2c5c42"/>
          <rect x="55" y="240" width="10" height="20" fill="#3e2723"/>
          <rect x="335" y="240" width="10" height="20" fill="#3e2723"/>
          
          <!-- Ground snow/soil -->
          <rect y="250" width="400" height="50" fill="#d3c7a9" opacity="0.6"/>
          
          <!-- Graphic Text -->
          <text x="200" y="50" font-family="'Lora', Georgia, serif" font-weight="bold" font-size="20" fill="var(--theme-${movie.childKey}-primary)" text-anchor="middle">
            ${movie.thumbnailEmoji} Age ${movie.age}
          </text>
        </svg>

        <!-- Floating Labels -->
        <span class="card-child-label var-bg" style="background-color: var(--theme-${movie.childKey}-primary);">${movie.childName}</span>
        <span class="card-year-label">${movie.year}</span>
        
        <!-- Hover Play Button overlay -->
        <div class="play-overlay">
          <div class="play-button-icon" style="color: var(--theme-${movie.childKey}-primary);">▶</div>
        </div>
      </div>
      <div class="card-caption">
        <h4>${movie.title}</h4>
        <span class="card-age-tag">Age ${movie.age} Movie (${movie.duration})</span>
      </div>
    </article>
  `;
}

// Render Video Grid Section
function renderVideoGrid() {
  const filtered = getFilteredData();
  
  // Update showing count label
  if (filtered.length === movieData.length) {
    DOM.activeFiltersSummary.textContent = `Showing all ${movieData.length} birthday movies`;
  } else {
    DOM.activeFiltersSummary.textContent = `Found ${filtered.length} of ${movieData.length} movies matching criteria`;
  }

  // Clear Grid
  DOM.videoGrid.innerHTML = "";

  if (filtered.length === 0) {
    DOM.videoGrid.hidden = true;
    DOM.emptyState.hidden = false;
    return;
  }

  DOM.videoGrid.hidden = false;
  DOM.emptyState.hidden = true;

  // Insert cards
  filtered.forEach(movie => {
    DOM.videoGrid.insertAdjacentHTML("beforeend", createVideoCardHTML(movie));
  });

  // Attach card click handlers
  DOM.videoGrid.querySelectorAll(".video-card").forEach(card => {
    card.addEventListener("click", () => {
      const movieId = card.dataset.id;
      const movie = movieData.find(m => m.id === movieId);
      if (movie) openVideoModal(movie);
    });
  });
}


// ==========================================================================
// Modal Dialog Controls & Custom HTML5 Video Player
// ==========================================================================
function openVideoModal(movie) {
  state.activeVideo = movie;
  const child = childrenConfig[movie.childKey];
  const parsedUrl = parseVideoUrl(movie.videoUrl);

  // Set modal details data
  DOM.modalTitle.textContent = movie.title;
  DOM.modalDescription.textContent = movie.description;
  DOM.modalChildBadge.textContent = movie.childName;
  DOM.modalChildBadge.style.backgroundColor = child.color;
  DOM.modalAgeBadge.textContent = `Age ${movie.age}`;
  DOM.modalYearBadge.textContent = `Year ${movie.year}`;

  // Reset video source & load
  DOM.modalVideo.src = parsedUrl.streamUrl;
  DOM.modalVideo.load();

  // If it's a Google Drive link, show a helper overlay in case streaming fails/permission issues
  if (parsedUrl.isGoogleDrive) {
    DOM.videoErrorOverlay.hidden = false;
    DOM.videoDirectLink.href = parsedUrl.directUrl;
    DOM.videoErrorOverlay.style.background = "rgba(0, 0, 0, 0.4)"; // overlay transparency
    DOM.modalVideo.classList.add("blur-filter");
  } else {
    DOM.videoErrorOverlay.hidden = true;
    DOM.modalVideo.classList.remove("blur-filter");
  }

  // Open native Modal dialog
  DOM.videoModal.showModal();
  
  // Try to play video automatically
  DOM.modalVideo.play().catch(error => {
    console.log("Auto-play prevented by browser security policy. User interaction required.");
  });

  // Render comments for this memory
  renderCommentsList(movie.id);
  
  // Set modal colors to match the child theme dynamically
  DOM.videoModal.setAttribute("style", `--accent-primary: var(--theme-${movie.childKey}-primary); --accent-secondary: var(--theme-${movie.childKey}-secondary);`);
}

function closeVideoModal() {
  // Pause video and clear source to stop downloads
  DOM.modalVideo.pause();
  DOM.modalVideo.src = "";
  DOM.videoModal.close();
  state.activeVideo = null;
}

// ==========================================================================
// Family Guestbook & Comments Logic (Persisted locally on device via LocalStorage)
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

  comments.forEach(c => {
    const html = `
      <div class="comment-item">
        <div class="comment-meta">
          <span class="comment-author">${escapeHTML(c.author)}</span>
          <span class="comment-date">${c.date}</span>
        </div>
        <div class="comment-text">${escapeHTML(c.text)}</div>
      </div>
    `;
    DOM.commentsList.insertAdjacentHTML("beforeend", html);
  });
  
  // Auto scroll to bottom of comments
  DOM.commentsList.scrollTop = DOM.commentsList.scrollHeight;
}

function handleCommentSubmit(e) {
  e.preventDefault();
  if (!state.activeVideo) return;

  const author = DOM.commentAuthorInput.value.trim();
  const text = DOM.commentTextInput.value.trim();

  if (!author || !text) return;

  const newComment = {
    author: author,
    text: text,
    date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
  };

  saveComment(state.activeVideo.id, newComment);
  renderCommentsList(state.activeVideo.id);

  // Clear text field, retain author name for ease of subsequent comments
  DOM.commentTextInput.value = "";
  DOM.commentTextInput.focus();
}

// Prevent HTML injections in comments
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

// ==========================================================================
// Initialization on page load
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialise core event handlers
  initEventListeners();
  
  // 2. Load preferred theme indicator
  const activeTheme = document.documentElement.getAttribute("data-theme") || "light";
  updateThemeToggleButton(activeTheme);

  // 3. Select Initial Tab based on URL Hash
  const hash = window.location.hash.replace("#", "");
  if (hash && ["dashboard", "archive"].includes(hash)) {
    switchTab(hash);
  } else {
    switchTab("dashboard");
  }

  // 4. Render initial elements
  renderVideoGrid();
});
