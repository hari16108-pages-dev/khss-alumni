/**
 * ==============================================================================
 * MEMORIES & PHOTO VAULT ENGINE
 * Supports: ACAS, NITT, KHSS, AUPA Alumni Community Portals
 * Features:
 *   1. Fullscreen Multi-Photo & Memory Upload Screen (Back & Close buttons)
 *   2. Multiple Photos per Memory with Expand/Collapse buttons & Thumbnail Strip
 *   3. Hierarchical Tree View Browser (Batch Year > Category > Memory > Photos)
 *   4. Rich Social Media Share Sheet (WhatsApp, FB, X, LinkedIn, Telegram, Reddit, Email, SMS, Native, Download, Copy Link)
 *   5. Enhanced Lightbox with Filmstrip, Photo Counter, Zoom, Rotate & Auto-Slideshow
 *   6. Expand All / Collapse All Multi-Photos across Cards & Tree
 * ==============================================================================
 */

(function() {
  'use strict';

  // 1. Detect current project environment
  function detectProjectConfig() {
    const title = (document.title || "").toLowerCase();
    const href = (window.location.href || "").toLowerCase();
    
    if (title.includes("aditanar") || href.includes("aditanar") || href.includes("acas")) {
      return {
        code: "ACAS",
        name: "Aditanar College of Arts and Science",
        tagline: "Tiruchendur • Estd. 1965",
        driveFolder: "My Drive > VIRA > Apps > Databases > Alumni > ACAS > Media",
        driveUrl: "https://drive.google.com/drive/folders/1QVOIZ_PIJtc9RKF1AUHrFeiKHj9HgRSF",
        storageKey: (typeof STORAGE_KEYS !== "undefined" && STORAGE_KEYS.MEMORIES) ? STORAGE_KEYS.MEMORIES : "acas_memories_database_v1",
        syncSystem: () => (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" ? ACAS_LIVE_SYNC_SYSTEM : null),
        accentColor: "#f59e0b"
      };
    } else if (title.includes("nit") || title.includes("rec") || href.includes("nitt") || href.includes("mme")) {
      return {
        code: "NITT",
        name: "REC / NIT Tiruchirappalli (MME)",
        tagline: "Metallurgical & Materials Engineering • Estd. 1964",
        driveFolder: "My Drive > VIRA > Apps > Databases > Alumni > NITT > Media",
        driveUrl: "https://drive.google.com/drive/folders/19t2RG3UOuzX2TDZZqLgZmlPvr5dwCx0o",
        storageKey: (typeof STORAGE_KEYS !== "undefined" && STORAGE_KEYS.MEMORIES) ? STORAGE_KEYS.MEMORIES : "recmme_memories_database_v1",
        syncSystem: () => (typeof RECMME_LIVE_SYNC_SYSTEM !== "undefined" ? RECMME_LIVE_SYNC_SYSTEM : null),
        accentColor: "#0284c7"
      };
    } else if (title.includes("kamlavati") || title.includes("khss") || href.includes("khss") || href.includes("sahupuram")) {
      return {
        code: "KHSS",
        name: "Kamlavati Higher Secondary School",
        tagline: "Sahupuram (DCW) • Estd. 1974",
        driveFolder: "My Drive > VIRA > Apps > Databases > Alumni > KHSS > Media",
        driveUrl: "https://drive.google.com/drive/folders/1vG23eQTK5PAf-NFmJb8g6MpZU8fy8mQq",
        storageKey: (typeof STORAGE_KEYS !== "undefined" && STORAGE_KEYS.MEMORIES) ? STORAGE_KEYS.MEMORIES : "khss_memories_database_v1",
        syncSystem: () => (typeof KHSS_LIVE_SYNC_SYSTEM !== "undefined" ? KHSS_LIVE_SYNC_SYSTEM : null),
        accentColor: "#10b981"
      };
    } else {
      // Default to AUPA (Anna University Physics Alumni)
      return {
        code: "AUPA",
        name: "Anna University Physics Alumni (CEG)",
        tagline: "Dept. of Physics, College of Engineering Guindy • Estd. 1794/1978",
        driveFolder: "My Drive > VIRA > Apps > Databases > Alumni > AUPA > Media",
        driveUrl: "https://drive.google.com/drive/folders/1wxO9hkxVWTv1Opxs_XLXl3mTH7JYqtiR",
        storageKey: (typeof STORAGE_KEYS !== "undefined" && STORAGE_KEYS.MEMORIES) ? STORAGE_KEYS.MEMORIES : "aupa_memories_database_v1",
        syncSystem: () => (typeof AUPA_LIVE_SYNC_SYSTEM !== "undefined" ? AUPA_LIVE_SYNC_SYSTEM : null),
        accentColor: "#8b5cf6"
      };
    }
  }

  const CONFIG = detectProjectConfig();

  // 2. Curated Historic Memories Seed with Multi-Photo Collections
  const CURATED_HISTORIC_SEEDS = {
    ACAS: [
      {
        id: "mem-acas-01",
        title: "Prof. Dr. Madhavan Yegnanarayanan's 78th Birthday Blessings",
        category: "faculty",
        batch: "1969–2007 (38 Yrs ACAS Physics)",
        author: "Prof. Dr. Madhavan Yegnanarayanan",
        location: "Chennai / Tiruchendur",
        date: "2026-09-05",
        imageUrl: "prof_madhavan_yegnanarayanan.jpg",
        images: [
          "prof_madhavan_yegnanarayanan.jpg",
          "og-preview.jpg",
          "og-preview-square.jpg"
        ],
        story: "38 years of glorious memories in Aditanar College Physics Department! Revered tributes to Principal Dr. R. Kanagasabapathi ('Teacher of Teachers'), Prof. Cyril Raj Fernando, and our dear departed colleagues. Blessed to see our students win BARC national awards and achieve global heights. Heartfelt Teachers' Day blessings to all 60+ batches worldwide! Vetrivel Muruganukku Arohara.",
        likes: 124
      },
      {
        id: "mem-acas-02",
        title: "Virapandianpatnam Campus Arch & Inaugural Assembly 1965",
        category: "campus",
        batch: "1967 B.A. Economics",
        author: "Thiru. M. S. Sundaram",
        location: "Chennai, India",
        date: "2026-08-15",
        imageUrl: "og-preview.jpg",
        images: [
          "og-preview.jpg",
          "og-preview-square.jpg"
        ],
        story: "Standing by the Virapandianpatnam campus gate with the holy temple breeze flowing from Tiruchendur in 1965, listening to the golden inaugural address of Founder Thiru Si. Pa. Aditanar. He established this college for all of us from rural villages to reach the highest peaks of education and service.",
        likes: 89
      },
      {
        id: "mem-acas-03",
        title: "Legendary Volleyball Championship at Sivanthi Grounds",
        category: "sports",
        batch: "1984 B.Sc. Zoology",
        author: "Thiru. A. Dharmaraj",
        location: "Tirunelveli, India",
        date: "2026-07-20",
        imageUrl: "og-preview-square.jpg",
        story: "The legendary volleyball matches at the Dr. Sivanthi Adityan ground! Teams from all over South India came to play. The sports culture instilled discipline, camaraderie, and confidence that has guided me all through my life. ACAS was the undisputed champion!",
        likes: 67
      },
      {
        id: "mem-acas-04",
        title: "Pioneering Turbo C in DOS: ACAS Computer Center 1995",
        category: "labs",
        batch: "1995 B.Sc. Computer Science",
        author: "Thiru. G. Jayakumar",
        location: "Bengaluru, India",
        date: "2026-06-12",
        imageUrl: "og-preview.png",
        images: [
          "og-preview.png",
          "og-preview-square.png"
        ],
        story: "Aditanar College was a pioneer in bringing Computer Science to the southern districts in the 1990s! Typing C programs in Turbo C on DOS screens in the newly inaugurated ACAS Computer Center was an unforgettable thrill. Look at where our classmates are today across Silicon Valley, Chennai, and Europe.",
        likes: 95
      },
      {
        id: "mem-acas-05",
        title: "Tiruchendur Seashore Morning Walk & Temple Bell Assembly",
        category: "archives",
        batch: "1994 M.Sc. Zoology",
        author: "Dr. S. Muthukrishnan",
        location: "Thoothukudi, India",
        date: "2026-05-18",
        imageUrl: "og-preview-square.png",
        story: "Tiruchendur seashore morning walks before 9:00 AM assembly, the sound of the college bell ringing across the green palm trees, and the warm mentorship of our professors that lasted a lifetime. Long live ACAS!",
        likes: 82
      },
      {
        id: "mem-acas-06",
        title: "Dedication of the Diamond Jubilee Global Alumni Portal",
        category: "reunions",
        batch: "1982 B.Sc. Physics",
        author: "Thiru. S. Veerabagu",
        location: "Chennai, India",
        date: "2026-11-17",
        imageUrl: "prof_madhavan_yegnanarayanan.jpg",
        images: [
          "prof_madhavan_yegnanarayanan.jpg",
          "og-preview.jpg",
          "og-preview-square.jpg"
        ],
        story: "Heartfelt salutations to Founder Thiru Si. Pa. Aditanar, Patron Padmashri Dr. B. Sivanthi Adityan, beloved Retired Professor Dr. Madhavan Yegnanarayanan, and all our distinguished faculty. Immense joy to build and dedicate this official Alumni Connect web app for our beloved Aditanar College across all 60+ batches worldwide!",
        likes: 156
      }
    ],
    NITT: [
      {
        id: "mem-nitt-01",
        title: "MME Foundry Practice & Cupola Furnace Pouring (1985)",
        category: "labs",
        batch: "1985 B.E. Metallurgical Engg",
        author: "Dr. K. Rangarajan",
        location: "Trichy / Chennai",
        date: "2026-08-10",
        imageUrl: "og-preview.jpg",
        images: [
          "og-preview.jpg",
          "og-preview-square.jpg"
        ],
        story: "Unforgettable heat radiating from the cupola furnace in the MME foundry lab! Working with molten metal casting under the guidance of Dr. Sankaranarayanan taught us the real meaning of metallurgy. Those white lab coats and safety goggles were our badges of pride.",
        likes: 112
      },
      {
        id: "mem-nitt-02",
        title: "METTLE Metallurgy National Symposium at Octagon",
        category: "reunions",
        batch: "1994 M.Tech Materials Science",
        author: "S. Venkatachalam",
        location: "Pune, India",
        date: "2026-07-15",
        imageUrl: "og-preview-square.jpg",
        images: [
          "og-preview-square.jpg",
          "og-preview.png"
        ],
        story: "Organizing METTLE at the iconic Octagon auditorium! Teams from IIT Madras, IISc Bangalore, and BHU gathered at REC Trichy. Night vigils in the department computer room making banners and symposium brochures formed friendships for a lifetime.",
        likes: 88
      },
      {
        id: "mem-nitt-03",
        title: "REC Clock Tower & Orion Lecture Hall Complex Memories",
        category: "campus",
        batch: "1989 B.E. Metallurgy",
        author: "Arunachalam Murugan",
        location: "Detroit, USA",
        date: "2026-06-25",
        imageUrl: "og-preview.png",
        story: "Bicycling across the sprawling 800-acre REC Trichy campus, the morning sun gleaming over the iconic Clock Tower, and Chai sessions at Mega Mess during semester exams. REC gave us wings to lead global manufacturing and research.",
        likes: 145
      },
      {
        id: "mem-nitt-04",
        title: "Tribute to Dr. S. Ramanathan & Process Metallurgy Faculty",
        category: "faculty",
        batch: "1998 M.Tech MME",
        author: "Dr. Priya Sundar",
        location: "Munich, Germany",
        date: "2026-05-04",
        imageUrl: "og-preview-square.png",
        story: "Revered salutations to our legendary MME professors. Their deep mastery in thermodynamics, phase diagrams, and non-destructive testing inspired countless students to pursue doctoral research and leadership in aerospace and materials.",
        likes: 97
      }
    ],
    KHSS: [
      {
        id: "mem-khss-01",
        title: "Morning Bicycle Bell Symphony at DCW Sahupuram Colony",
        category: "campus",
        batch: "1990 Higher Secondary",
        author: "M. Ganesan",
        location: "Sahupuram / Tirunelveli",
        date: "2026-08-20",
        imageUrl: "og-preview.jpg",
        images: [
          "og-preview.jpg",
          "og-preview-square.jpg"
        ],
        story: "Hundreds of bicycles pedaling together through the serene, green DCW chemical colony roads at 8:30 AM! The towering palm trees, the rhythmic hum of the plant, and our principal waiting with a warm smile at the school gates.",
        likes: 134
      },
      {
        id: "mem-khss-02",
        title: "Sahupuram Sports Ground Annual Meet & Torch Lighting",
        category: "sports",
        batch: "1994 SSLC",
        author: "T. Rajeswari",
        location: "Chennai, India",
        date: "2026-07-12",
        imageUrl: "og-preview-square.jpg",
        story: "March past on the red soil Sahupuram sports ground! The thunderous cheering from the four houses (Cauvery, Vaigai, Tamirabarani, Bhavani), athletic relay races, and receiving medals from DCW managing directors.",
        likes: 99
      },
      {
        id: "mem-khss-03",
        title: "Kamlavati School Annual Day Drama in Open-Air Theatre",
        category: "reunions",
        batch: "1992 Higher Secondary",
        author: "S. Shanmugam",
        location: "Bengaluru, India",
        date: "2026-06-18",
        imageUrl: "og-preview.png",
        images: [
          "og-preview.png",
          "og-preview-square.png"
        ],
        story: "Practicing Tamil and English plays for Annual Day under the guidance of our beloved teachers. The vibrant costumes, stage lighting, and parents sitting under the stars on Sahupuram grounds made those evenings unforgettable.",
        likes: 78
      },
      {
        id: "mem-khss-04",
        title: "Heartfelt Tribute to Our Kamlavati Headmasters & Gurus",
        category: "faculty",
        batch: "1988 SSLC",
        author: "K. Palanivel",
        location: "Coimbatore, India",
        date: "2026-05-10",
        imageUrl: "og-preview-square.png",
        story: "The discipline, values, and love imparted by our teachers in Sahupuram laid the foundation for our entire careers. Teachers stay after school hours to help each student succeed in board exams.",
        likes: 110
      }
    ],
    AUPA: [
      {
        id: "mem-aupa-01",
        title: "Superconductivity Lab with Prof. Dr. R. Asokamani",
        category: "faculty",
        batch: "1992 M.Sc. Materials Science",
        author: "Dr. V. Chandrasekaran",
        location: "Chennai / Geneva",
        date: "2026-08-14",
        imageUrl: "og-preview.jpg",
        images: [
          "og-preview.jpg",
          "og-preview-square.jpg"
        ],
        story: "Prof. Asokamani's electrifying lectures on High-Tc Superconductors and Band Theory at the CEG Physics Department seminar hall! His passion, mentorship, and international collaborations set our department on the global map.",
        likes: 142
      },
      {
        id: "mem-aupa-02",
        title: "CEG Red Brick Building & Guindy Campus Nostalgia",
        category: "campus",
        batch: "1995 M.Sc. Physics",
        author: "G. Ramasamy",
        location: "Hyderabad, India",
        date: "2026-07-28",
        imageUrl: "og-preview-square.jpg",
        story: "Walking through the heritage red-brick corridors of the College of Engineering Guindy (Estd. 1794). Late night discussions at the physics library, research experiments on X-ray diffraction, and friendships spanning decades.",
        likes: 118
      },
      {
        id: "mem-aupa-03",
        title: "National Science Day Laser & Condensed Matter Symposium",
        category: "labs",
        batch: "1998 M.Phil Physics",
        author: "Dr. K. Anuradha",
        location: "San Jose, USA",
        date: "2026-06-22",
        imageUrl: "og-preview.png",
        images: [
          "og-preview.png",
          "og-preview-square.png"
        ],
        story: "Showcasing laser optics and thin-film deposition demonstrations to visiting school and college students on National Science Day. CEG Physics always fostered a spirit of inquiry and practical excellence.",
        likes: 85
      },
      {
        id: "mem-aupa-04",
        title: "AUPA Physics Alumni Diamond Jubilee Reunion",
        category: "reunions",
        batch: "1988 M.Sc. Physics",
        author: "S. Veerabagu",
        location: "Chennai, India",
        date: "2026-11-17",
        imageUrl: "og-preview-square.png",
        images: [
          "og-preview-square.png",
          "og-preview.jpg"
        ],
        story: "Proud to unite generations of physics scholars, professors, researchers, and corporate leaders across Anna University. Together, we provide endowment scholarships, guide research scholars, and uphold CEG physics glory!",
        likes: 168
      }
    ]
  };

  // State Management
  let currentCategory = 'all';
  let currentSearchQuery = '';
  let currentBatchFilter = 'all';
  let adminModeEnabled = false;
  let activeLightboxMemoryId = null;
  let activeLightboxPhotoIdx = 0;
  let filteredMemoriesCache = [];
  let currentViewMode = 'grid'; // 'grid' or 'tree'
  let allPhotosExpanded = false;
  let activeShareMemory = null;
  let slideshowInterval = null;
  let currentZoomLevel = 1;
  let currentRotation = 0;

  // Staged multi-photo uploads list: array of { dataUrl, name, size }
  let stagedImagesList = [];

  // 3. Storage Helpers
  function getStoredMemories() {
    try {
      const raw = localStorage.getItem(CONFIG.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn("Error reading stored memories", e);
    }
    const seed = CURATED_HISTORIC_SEEDS[CONFIG.code] || CURATED_HISTORIC_SEEDS.ACAS;
    saveMemories(seed);
    return seed;
  }

  function saveMemories(list) {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(list));
    } catch (e) {
      console.error("Error saving memories", e);
    }
  }

  function isSuperAdmin() {
    if (typeof isSuperAdminAuthenticated === "function" && isSuperAdminAuthenticated()) {
      return true;
    }
    return adminModeEnabled;
  }

  // 4. Quick Portal Navigation Hub (3D Flip Tiles)
  function renderHomeSwiggyHub() {
    const heroHeader = document.querySelector('header#home');
    if (!heroHeader || document.getElementById('home-swiggy-hub')) return;

    const hubEl = document.createElement('div');
    hubEl.className = 'home-swiggy-hub quick-portal-hub';
    hubEl.id = 'home-swiggy-hub';
    hubEl.innerHTML = `
      <div class="home-swiggy-hub-header quick-portal-hub-header">
        <div style="display: flex; align-items: center; gap: 0.65rem;">
          <div class="home-swiggy-hub-badge quick-hub-badge">
            <i class="fa-solid fa-compass"></i> Quick Navigation Hub
          </div>
          <h3 class="home-swiggy-hub-title quick-portal-hub-title">Explore All Portal Sections</h3>
        </div>
        <p class="home-swiggy-hub-subtitle quick-portal-hub-subtitle">Quick jump to any feature &bull; 3D Interactive Tiles &bull; Never miss a section</p>
      </div>

      <div class="quick-tiles-grid">
        <div class="tile-flip-card tile-theme-home" onclick="if(typeof navigateToSection==='function'){navigateToSection('home');}else{location.hash='home';}">
          <div class="tile-flip-inner">
            <div class="tile-face tile-front">
              <div class="tile-front-header">
                <div class="tile-front-icon"><i class="fa-solid fa-house"></i></div>
                <span class="tile-front-badge">Overview</span>
                <span class="tile-flip-cue"><i class="fa-solid fa-rotate"></i> Flip</span>
              </div>
              <div class="tile-front-body">
                <h4 class="tile-front-title">Home Portal</h4>
                <p class="tile-front-sub">Campus news, live updates &amp; alumni milestones</p>
              </div>
            </div>
            <div class="tile-face tile-back">
              <div class="tile-back-top">
                <span class="tile-back-category"><i class="fa-solid fa-house"></i> Home Overview</span>
                <p class="tile-back-desc">Welcome to the alumni network! Stay connected with latest college developments &amp; events.</p>
              </div>
              <div class="tile-back-action"><span>Enter Home</span><i class="fa-solid fa-arrow-right"></i></div>
            </div>
          </div>
        </div>

        <div class="tile-flip-card tile-theme-directory" onclick="if(typeof navigateToSection==='function'){navigateToSection('directory');}else{location.hash='directory';}">
          <div class="tile-flip-inner">
            <div class="tile-face tile-front">
              <div class="tile-front-header">
                <div class="tile-front-icon"><i class="fa-solid fa-address-book"></i></div>
                <span class="tile-front-badge">Network</span>
                <span class="tile-flip-cue"><i class="fa-solid fa-rotate"></i> Flip</span>
              </div>
              <div class="tile-front-body">
                <h4 class="tile-front-title">Alumni Directory</h4>
                <p class="tile-front-sub">Search verified batchmates, seniors &amp; professors worldwide</p>
              </div>
            </div>
            <div class="tile-face tile-back">
              <div class="tile-back-top">
                <span class="tile-back-category"><i class="fa-solid fa-address-book"></i> Member Search</span>
                <p class="tile-back-desc">Filter by year, degree, location, or company with instant WhatsApp and profile cards.</p>
              </div>
              <div class="tile-back-action"><span>Browse Directory</span><i class="fa-solid fa-arrow-right"></i></div>
            </div>
          </div>
        </div>

        <div class="tile-flip-card tile-theme-memories is-featured" onclick="if(typeof navigateToSection==='function'){navigateToSection('memories');}else{location.hash='memories';}">
          <div class="tile-flip-inner">
            <div class="tile-face tile-front">
              <div class="tile-front-header">
                <div class="tile-front-icon"><i class="fa-solid fa-camera-retro"></i></div>
                <span class="tile-front-badge">Nostalgia</span>
                <span class="tile-flip-cue"><i class="fa-solid fa-rotate"></i> Flip</span>
              </div>
              <div class="tile-front-body">
                <h4 class="tile-front-title">Memories Vault</h4>
                <p class="tile-front-sub">Campus photos, batch reunions, faculty tributes &amp; archives</p>
              </div>
            </div>
            <div class="tile-face tile-back">
              <div class="tile-back-top">
                <span class="tile-back-category"><i class="fa-solid fa-camera-retro"></i> Photo Vault</span>
                <p class="tile-back-desc">Upload campus photos with auto-compression, full screen view, multi-photo albums &amp; social sharing.</p>
              </div>
              <div class="tile-back-action"><span>Open Memories Vault</span><i class="fa-solid fa-arrow-right"></i></div>
            </div>
          </div>
        </div>

        <div class="tile-flip-card tile-theme-conference" onclick="if(typeof navigateToSection==='function'){navigateToSection('conference-chat');}else{location.hash='conference-chat';}">
          <div class="tile-flip-inner">
            <div class="tile-face tile-front">
              <div class="tile-front-header">
                <div class="tile-front-icon"><i class="fa-solid fa-users-viewfinder"></i></div>
                <span class="tile-front-badge">Live Chat</span>
                <span class="tile-flip-cue"><i class="fa-solid fa-rotate"></i> Flip</span>
              </div>
              <div class="tile-front-body">
                <h4 class="tile-front-title">Conference &amp; Chat</h4>
                <p class="tile-front-sub">Real-time alumni group chat room &amp; instant messaging</p>
              </div>
            </div>
            <div class="tile-face tile-back">
              <div class="tile-back-top">
                <span class="tile-back-category"><i class="fa-solid fa-users-viewfinder"></i> Live Room</span>
                <p class="tile-back-desc">Connect with batchmates in real-time with WebRTC video calling &amp; interactive channels.</p>
              </div>
              <div class="tile-back-action"><span>Join Room</span><i class="fa-solid fa-arrow-right"></i></div>
            </div>
          </div>
        </div>
      </div>
    `;

    heroHeader.parentNode.insertBefore(hubEl, heroHeader.nextSibling);
  }

  // 5. Enhance Swiggy Navbar
  function enhanceSwiggyNavbarMemories() {
    const memTab = document.querySelector('.nav-link.swiggy-tab[data-section="memories"]');
    if (memTab && !memTab.querySelector('.memories-glow-dot')) {
      const dot = document.createElement('span');
      dot.className = 'memories-glow-dot';
      memTab.appendChild(dot);
    }
  }

  // 6. Batch Filter Dropdown Population
  function populateBatchFilterDropdown(memoriesList) {
    const select = document.getElementById("memories-batch-filter");
    if (!select) return;

    const batches = new Set();
    memoriesList.forEach(m => {
      if (m.batch && m.batch.trim()) {
        const yr = m.batch.match(/\d{4}/);
        if (yr) batches.add(yr[0]);
        else batches.add(m.batch.trim());
      }
    });

    const sorted = Array.from(batches).sort((a, b) => b.localeCompare(a));
    const currentVal = select.value || 'all';

    select.innerHTML = '<option value="all">🎓 All Batches</option>' + 
      sorted.map(b => `<option value="${b}">${b}</option>`).join('');

    if (sorted.includes(currentVal)) {
      select.value = currentVal;
    }
  }

  // 7. Update Category Counts
  function updateCategoryPillCounts(memoriesList) {
    const counts = { all: memoriesList.length, campus: 0, reunions: 0, labs: 0, sports: 0, faculty: 0, archives: 0 };
    memoriesList.forEach(m => {
      const cat = (m.category || 'archives').toLowerCase();
      if (counts[cat] !== undefined) counts[cat]++;
      else counts.archives++;
    });

    for (let k in counts) {
      const el = document.getElementById(`cat-count-${k}`);
      if (el) el.textContent = counts[k];
    }
  }

  // Helper: Escape HTML strings safely
  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Helper: Retrieve all photo URLs for a memory
  function getMemoryPhotos(item) {
    if (!item) return ["og-preview-square.jpg"];
    if (Array.isArray(item.images) && item.images.length > 0) {
      return item.images;
    }
    const single = item.imageUrl || item.thumbnailUrl || item.driveUrl || "og-preview-square.jpg";
    return [single];
  }

  // 8. Render Memories Wall (Grid and Tree View)
  function renderMemoriesWall() {
    const grid = document.getElementById("memories-grid");
    const treeView = document.getElementById("memories-tree-view");
    if (!grid) return;

    const allMemories = getStoredMemories();
    populateBatchFilterDropdown(allMemories);
    updateCategoryPillCounts(allMemories);

    // Filter by Category
    let filtered = allMemories;
    if (currentCategory !== 'all') {
      filtered = filtered.filter(m => (m.category || 'archives').toLowerCase() === currentCategory);
    }

    // Filter by Search Query
    if (currentSearchQuery.trim()) {
      const q = currentSearchQuery.toLowerCase().trim();
      filtered = filtered.filter(m => 
        (m.title && m.title.toLowerCase().includes(q)) ||
        (m.story && m.story.toLowerCase().includes(q)) ||
        (m.text && m.text.toLowerCase().includes(q)) ||
        (m.author && m.author.toLowerCase().includes(q)) ||
        (m.batch && m.batch.toLowerCase().includes(q)) ||
        (m.location && m.location.toLowerCase().includes(q))
      );
    }

    // Filter by Batch
    if (currentBatchFilter !== 'all') {
      filtered = filtered.filter(m => m.batch && m.batch.includes(currentBatchFilter));
    }

    filteredMemoriesCache = filtered;

    const emptyState = document.getElementById("memories-empty-state");
    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (treeView) treeView.innerHTML = "";
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    if (currentViewMode === 'tree') {
      grid.style.display = 'none';
      if (treeView) {
        treeView.style.display = 'block';
        treeView.classList.remove('hidden');
        renderTreeView(filtered, treeView);
      }
    } else {
      if (treeView) {
        treeView.style.display = 'none';
        treeView.classList.add('hidden');
      }
      grid.style.display = 'grid';
      renderGridView(filtered, grid);
    }
  }

  // Render Grid View with Multi-Photo Expand/Collapse
  function renderGridView(memoriesList, container) {
    const admin = isSuperAdmin();

    container.innerHTML = memoriesList.map((m, idx) => {
      const photos = getMemoryPhotos(m);
      const isMulti = photos.length > 1;
      const primaryPhoto = photos[0];
      const title = m.title || m.caption || "Cherished Campus Memory";
      const text = m.story || m.text || "";
      const author = m.author || "Alumnus";
      const batch = m.batch || "Alumni Fraternity";
      const location = m.location || "India";
      const likes = m.likes || 0;
      const categoryTag = (m.category || "Memory").toUpperCase();
      const initials = author.split(" ").map(w => w[0]).filter(Boolean).slice(0, 2).join("").toUpperCase() || "AL";
      const isExpanded = allPhotosExpanded;

      return `
        <article class="memory-vault-card" data-id="${m.id}" data-index="${idx}">
          <!-- Photo Media Header -->
          <div class="memory-card-media" onclick="MEMORIES_VAULT_MANAGER.openLightbox('${m.id}', 0)" title="Click to view full photo">
            <img src="${primaryPhoto}" alt="${escapeHtml(title)}" loading="lazy" onerror="this.onerror=null;this.src='og-preview-square.jpg';">
            <div class="memory-card-media-overlay">
              <div class="media-top-badges">
                <span class="badge-cat-tag"><i class="fa-solid fa-tag"></i> ${categoryTag}</span>
                <span class="badge-batch-tag">${escapeHtml(batch)}</span>
              </div>
              <div class="media-bottom-badges">
                ${isMulti ? `<span class="badge-multi-photos"><i class="fa-solid fa-images"></i> ${photos.length} Photos</span>` : `<span></span>`}
                <div class="media-expand-hint" title="Expand Fullscreen Photo">
                  <i class="fa-solid fa-expand"></i>
                </div>
              </div>
            </div>
          </div>

          <!-- Multi-Photo Expand / Collapse Bar -->
          ${isMulti ? `
            <div class="memory-card-expand-bar">
              <button type="button" class="btn-card-expand-photos ${isExpanded ? 'is-expanded' : ''}" id="btn-expand-${m.id}" onclick="MEMORIES_VAULT_MANAGER.toggleCardPhotosExpand('${m.id}', event)">
                <i class="fa-solid ${isExpanded ? 'fa-chevron-up' : 'fa-chevron-down'}"></i>
                <span class="expand-text">${isExpanded ? 'Collapse Photos' : `View All Photos (${photos.length})`}</span>
              </button>
              <button type="button" class="btn-tree-action" onclick="MEMORIES_VAULT_MANAGER.switchToTreeView('${m.id}', event)" title="View in Tree Hierarchy">
                <i class="fa-solid fa-folder-tree"></i> Tree View
              </button>
            </div>
            <div class="card-multi-photos-gallery ${isExpanded ? '' : 'hidden'}" id="card-gallery-${m.id}">
              ${photos.map((p, pIdx) => `
                <div class="card-mini-thumb" onclick="MEMORIES_VAULT_MANAGER.openLightbox('${m.id}', ${pIdx}, event)" title="View Photo #${pIdx + 1} enlarged">
                  <img src="${p}" alt="${escapeHtml(title)} - ${pIdx + 1}" loading="lazy" onerror="this.onerror=null;this.src='og-preview-square.jpg';">
                  <span class="mini-thumb-idx">${pIdx + 1}</span>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <!-- Body Content -->
          <div class="memory-card-body">
            <h4 class="memory-card-title">${escapeHtml(title)}</h4>
            <p class="memory-card-quote">"${escapeHtml(text)}"</p>

            <div class="memory-contributor-row">
              <div class="contributor-avatar">${initials}</div>
              <div class="contributor-info">
                <span class="contributor-name">${escapeHtml(author)}</span>
                <span class="contributor-sub"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(location)}</span>
              </div>
            </div>
          </div>

          <!-- Footer Actions Bar (Drive button removed as requested) -->
          <div class="memory-card-footer">
            <div class="card-footer-left">
              <button type="button" class="btn-card-action" onclick="MEMORIES_VAULT_MANAGER.toggleLike('${m.id}', event)" title="Heart this memory">
                <i class="fa-solid fa-heart"></i> <span id="like-count-${m.id}">${likes}</span>
              </button>
              <button type="button" class="btn-card-action btn-card-share" onclick="MEMORIES_VAULT_MANAGER.openSocialShareModal('${m.id}', event)" title="Share memory via Social Media">
                <i class="fa-solid fa-share-nodes"></i> Share
              </button>
              <button type="button" class="btn-card-action" onclick="MEMORIES_VAULT_MANAGER.copyLink('${m.id}', event)" title="Copy permalink">
                <i class="fa-solid fa-link"></i> Link
              </button>
            </div>
            <div class="card-footer-right">
              ${admin ? `
                <button type="button" class="btn-card-action btn-card-delete" onclick="MEMORIES_VAULT_MANAGER.deleteMemory('${m.id}', event)" title="Delete Memory (Admin)">
                  <i class="fa-solid fa-trash"></i> Delete
                </button>
              ` : ''}
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // Render Hierarchical Tree View (Batch > Category > Memory > Photos)
  function renderTreeView(memoriesList, container) {
    // Group by Batch Year
    const batchGroups = {};
    let totalPhotosCount = 0;

    memoriesList.forEach(m => {
      const photos = getMemoryPhotos(m);
      totalPhotosCount += photos.length;
      const b = (m.batch || "Alumni Fraternity").trim();
      if (!batchGroups[b]) batchGroups[b] = [];
      batchGroups[b].push(m);
    });

    const sortedBatches = Object.keys(batchGroups).sort((a, b) => b.localeCompare(a));

    container.innerHTML = `
      <div class="tree-toolbar">
        <div class="tree-toolbar-left">
          <span class="tree-stat-pill"><i class="fa-solid fa-folder-tree"></i> ${sortedBatches.length} Batches</span>
          <span class="tree-stat-pill"><i class="fa-solid fa-images"></i> ${totalPhotosCount} Photos</span>
          <span class="tree-stat-pill"><i class="fa-solid fa-book-open"></i> ${memoriesList.length} Stories</span>
        </div>
        <div class="tree-toolbar-right" style="display: flex; gap: 0.5rem;">
          <button type="button" class="btn-tree-tool" onclick="MEMORIES_VAULT_MANAGER.expandAllTreeNodes()"><i class="fa-solid fa-plus"></i> Expand All</button>
          <button type="button" class="btn-tree-tool" onclick="MEMORIES_VAULT_MANAGER.collapseAllTreeNodes()"><i class="fa-solid fa-minus"></i> Collapse All</button>
          <button type="button" class="btn-tree-tool" onclick="MEMORIES_VAULT_MANAGER.setViewMode('grid')"><i class="fa-solid fa-border-all"></i> Card Grid</button>
        </div>
      </div>

      <div class="tree-root-nodes">
        ${sortedBatches.map((batchName, bIdx) => {
          const items = batchGroups[batchName];
          let batchPhotos = 0;
          items.forEach(it => { batchPhotos += getMemoryPhotos(it).length; });

          // Group items by category
          const catGroups = {};
          items.forEach(it => {
            const cat = (it.category || "archives").toLowerCase();
            if (!catGroups[cat]) catGroups[cat] = [];
            catGroups[cat].push(it);
          });

          return `
            <div class="tree-batch-node is-open" id="tree-batch-${bIdx}">
              <div class="tree-batch-header" onclick="MEMORIES_VAULT_MANAGER.toggleTreeNode('tree-batch-${bIdx}')">
                <div class="tree-batch-title-wrap">
                  <i class="fa-solid fa-chevron-right tree-chevron"></i>
                  <i class="fa-solid fa-graduation-cap" style="color: #f59e0b;"></i>
                  <span>${escapeHtml(batchName)}</span>
                </div>
                <span class="tree-badge-count">${items.length} Memories • ${batchPhotos} Photos</span>
              </div>
              <div class="tree-batch-body">
                ${Object.keys(catGroups).map(catName => {
                  const catItems = catGroups[catName];
                  return `
                    <div class="tree-cat-node">
                      <div class="tree-cat-header">
                        <i class="fa-solid fa-folder-open" style="color: #0284c7;"></i>
                        <span>${catName.toUpperCase()} (${catItems.length})</span>
                      </div>
                      ${catItems.map(m => {
                        const photos = getMemoryPhotos(m);
                        return `
                          <div class="tree-memory-item">
                            <div class="tree-memory-left">
                              <img src="${photos[0]}" alt="${escapeHtml(m.title)}" class="tree-memory-thumb" onclick="MEMORIES_VAULT_MANAGER.openLightbox('${m.id}', 0)" onerror="this.onerror=null;this.src='og-preview-square.jpg';">
                              <div class="tree-memory-info">
                                <h6 class="tree-memory-title">${escapeHtml(m.title)}</h6>
                                <p class="tree-memory-meta">By ${escapeHtml(m.author)} • ${escapeHtml(m.location || 'India')} • <i class="fa-solid fa-heart" style="color:#ef4444;"></i> ${m.likes || 0}</p>
                              </div>
                            </div>
                            <div class="tree-memory-actions">
                              <button type="button" class="btn-tree-action" onclick="MEMORIES_VAULT_MANAGER.openLightbox('${m.id}', 0)">
                                <i class="fa-solid fa-expand"></i> View
                              </button>
                              <button type="button" class="btn-tree-action" onclick="MEMORIES_VAULT_MANAGER.openSocialShareModal('${m.id}', event)">
                                <i class="fa-solid fa-share-nodes"></i> Share
                              </button>
                            </div>
                            ${photos.length > 1 ? `
                              <div class="tree-photos-subgrid">
                                ${photos.map((p, pIdx) => `
                                  <img src="${p}" alt="${escapeHtml(m.title)} - ${pIdx + 1}" class="tree-sub-thumb" onclick="MEMORIES_VAULT_MANAGER.openLightbox('${m.id}', ${pIdx}, event)" title="Photo #${pIdx + 1}">
                                `).join('')}
                              </div>
                            ` : ''}
                          </div>
                        `;
                      }).join('')}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // 9. Client-side Image Compression with Canvas
  function compressImage(file, maxDimension = 1600, quality = 0.85) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = (e) => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > maxDimension) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            }
          } else {
            if (height > maxDimension) {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve({
            dataUrl: compressedDataUrl,
            width: width,
            height: height,
            name: file.name,
            origSize: file.size,
            compressedSize: Math.round(compressedDataUrl.length * 0.75)
          });
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // 10. Inject Modals into DOM (Fullscreen Upload, Social Share Sheet, Lightbox)
  function injectModals() {
    if (document.getElementById('modal-upload-memory')) return;

    const modalContainer = document.createElement('div');
    modalContainer.id = 'memories-dynamic-modals-container';
    modalContainer.innerHTML = `
      <!-- ===================================================================== -->
      <!-- 1. FULLSCREEN PHOTO & MEMORY UPLOAD SCREEN (BACK & CLOSE BUTTONS)     -->
      <!-- ===================================================================== -->
      <div class="memories-upload-fullscreen-screen" id="modal-upload-memory" role="dialog" aria-modal="true" aria-labelledby="upload-screen-title">
        <!-- Fullscreen Top App Bar -->
        <header class="upload-fullscreen-header">
          <div class="upload-fullscreen-header-left">
            <button type="button" class="upload-fullscreen-nav-btn upload-fullscreen-back-btn" onclick="MEMORIES_VAULT_MANAGER.closeUploadModal()" title="Back to Memories Wall" aria-label="Back">
              <i class="fa-solid fa-arrow-left"></i> <span>Back</span>
            </button>
          </div>
          <div class="upload-fullscreen-header-center">
            <h2 id="upload-screen-title" class="upload-fullscreen-title">
              <i class="fa-solid fa-cloud-arrow-up"></i> Share Campus Memories &amp; Photos
            </h2>
            <span class="upload-fullscreen-subtitle">Batch reunions, campus nostalgia, professor tributes &amp; memorable moments</span>
          </div>
          <div class="upload-fullscreen-header-right">
            <button type="button" class="upload-fullscreen-nav-btn upload-fullscreen-close-btn" onclick="MEMORIES_VAULT_MANAGER.closeUploadModal()" title="Close Fullscreen" aria-label="Close">
              <i class="fa-solid fa-xmark"></i> <span>Close</span>
            </button>
          </div>
        </header>

        <!-- Fullscreen Content Area -->
        <main class="upload-fullscreen-content">
          <div class="upload-fullscreen-inner">
            <form id="form-upload-memory" onsubmit="MEMORIES_VAULT_MANAGER.handleFormSubmit(event)">
              <!-- Step 1: Category -->
              <div class="upload-form-card">
                <div class="upload-card-header">
                  <span class="step-badge">1</span>
                  <h4>Select Memory Category *</h4>
                </div>
                <div class="upload-category-grid">
                  <label>
                    <input type="radio" name="uploadCategory" value="campus" class="upload-cat-radio" checked>
                    <span class="upload-cat-label"><i class="fa-solid fa-building-columns"></i> Campus</span>
                  </label>
                  <label>
                    <input type="radio" name="uploadCategory" value="reunions" class="upload-cat-radio">
                    <span class="upload-cat-label"><i class="fa-solid fa-users"></i> Reunions</span>
                  </label>
                  <label>
                    <input type="radio" name="uploadCategory" value="labs" class="upload-cat-radio">
                    <span class="upload-cat-label"><i class="fa-solid fa-flask-vial"></i> Labs</span>
                  </label>
                  <label>
                    <input type="radio" name="uploadCategory" value="sports" class="upload-cat-radio">
                    <span class="upload-cat-label"><i class="fa-solid fa-trophy"></i> Sports</span>
                  </label>
                  <label>
                    <input type="radio" name="uploadCategory" value="faculty" class="upload-cat-radio">
                    <span class="upload-cat-label"><i class="fa-solid fa-chalkboard-user"></i> Faculty</span>
                  </label>
                  <label>
                    <input type="radio" name="uploadCategory" value="archives" class="upload-cat-radio">
                    <span class="upload-cat-label"><i class="fa-solid fa-monument"></i> Historic</span>
                  </label>
                </div>
              </div>

              <!-- Step 2: Multi-Photo Upload Dropzone -->
              <div class="upload-form-card">
                <div class="upload-card-header">
                  <span class="step-badge">2</span>
                  <h4>Upload Photos / Images * <small>(Single or Multiple Photos Supported)</small></h4>
                </div>

                <div class="memory-dropzone" id="memory-dropzone" onclick="document.getElementById('memory-file-input').click()">
                  <i class="fa-solid fa-images dropzone-icon"></i>
                  <div class="dropzone-text">Drag &amp; Drop photos here, or Click to Browse</div>
                  <div class="dropzone-sub">Upload 1 or multiple photos (JPG, PNG, WebP) • Auto-optimized for high quality &amp; speed</div>
                  <div class="dropzone-actions">
                    <button type="button" class="dropzone-btn" onclick="event.stopPropagation(); document.getElementById('memory-file-input').click()">
                      <i class="fa-solid fa-folder-open"></i> Browse Files (Multiple)
                    </button>
                    <button type="button" class="dropzone-btn" onclick="event.stopPropagation(); document.getElementById('memory-camera-input').click()">
                      <i class="fa-solid fa-camera"></i> Camera
                    </button>
                  </div>
                  <!-- Multi-file input -->
                  <input type="file" id="memory-file-input" accept="image/*" multiple style="display:none;" onchange="MEMORIES_VAULT_MANAGER.handleMultiFileSelect(event)">
                  <input type="file" id="memory-camera-input" accept="image/*" capture="environment" style="display:none;" onchange="MEMORIES_VAULT_MANAGER.handleMultiFileSelect(event)">
                </div>

                <!-- Google Photos & External Image Link Section -->
                <div class="google-photos-link-section">
                  <div class="gphotos-section-header">
                    <div class="gphotos-title">
                      <i class="fa-brands fa-google" style="color: #ea4335;"></i>
                      <i class="fa-solid fa-photo-film" style="color: #fbbc05;"></i>
                      <span>Add via Google Photos / Image Link</span>
                    </div>
                    <span class="gphotos-tag">Instant Link Sync</span>
                  </div>
                  <div class="gphotos-input-row">
                    <div class="gphotos-input-wrap">
                      <i class="fa-solid fa-link"></i>
                      <input type="url" id="google-photos-input" class="gphotos-input" placeholder="Paste Google Photos share link or direct photo URL (https://...)" onkeydown="if(event.key==='Enter'){event.preventDefault(); MEMORIES_VAULT_MANAGER.addGooglePhotosLink();}">
                    </div>
                    <button type="button" class="btn-add-gphoto" onclick="MEMORIES_VAULT_MANAGER.addGooglePhotosLink()">
                      <i class="fa-solid fa-plus"></i> Add Link
                    </button>
                  </div>
                  <p class="gphotos-hint">
                    <i class="fa-solid fa-circle-info"></i> Paste Google Photos share link or direct photo URL (<code>photos.app.goo.gl/...</code>, <code>photos.google.com/...</code>, or <code>lh3.googleusercontent.com/...</code>). You can add multiple links.
                  </p>
                </div>

                <!-- Staged Photos Gallery Preview -->
                <div class="staged-photos-container" id="staged-photos-container" style="display:none;">
                  <div class="staged-photos-header">
                    <span class="staged-count-pill" id="staged-count-pill"><i class="fa-solid fa-circle-check"></i> 0 Photos Ready</span>
                    <button type="button" class="btn-clear-staged" onclick="MEMORIES_VAULT_MANAGER.clearAllStagedPhotos()">
                      <i class="fa-solid fa-trash"></i> Clear All
                    </button>
                  </div>
                  <div class="staged-photos-grid" id="staged-photos-grid">
                    <!-- Dynamic Staged Thumbs -->
                  </div>
                </div>
              </div>

              <!-- Step 3: Details -->
              <div class="upload-form-card">
                <div class="upload-card-header">
                  <span class="step-badge">3</span>
                  <h4>Story &amp; Contributor Details *</h4>
                </div>

                <div class="upload-form-row">
                  <div class="upload-form-group">
                    <label class="upload-form-label">Memory Title / Caption *</label>
                    <input type="text" id="upload-title" class="upload-form-input" placeholder="e.g. 1994 Physics Lab Day or Silver Jubilee Reunion" required>
                  </div>
                  <div class="upload-form-group">
                    <label class="upload-form-label">Batch / Degree *</label>
                    <input type="text" id="upload-batch" class="upload-form-input" placeholder="e.g. 1994 B.Sc Physics" required>
                  </div>
                </div>

                <div class="upload-form-group">
                  <label class="upload-form-label">Story / Cherished Tribute *</label>
                  <textarea id="upload-story" class="upload-form-textarea" rows="4" placeholder="Share the backstory, professor lectures, lab experiments, reunion anecdotes, or greetings to your batchmates..." required></textarea>
                </div>

                <div class="upload-form-row">
                  <div class="upload-form-group">
                    <label class="upload-form-label">Your Name *</label>
                    <input type="text" id="upload-author" class="upload-form-input" placeholder="e.g. Dr. K. Rajesh Kumar" required>
                  </div>
                  <div class="upload-form-group">
                    <label class="upload-form-label">Current City / Country</label>
                    <input type="text" id="upload-location" class="upload-form-input" placeholder="e.g. Chennai, India">
                  </div>
                </div>
              </div>
            </form>
          </div>
        </main>

        <!-- Fullscreen Sticky Footer -->
        <footer class="upload-fullscreen-footer">
          <div class="upload-fullscreen-footer-inner">
            <button type="button" class="btn-fullscreen-cancel" onclick="MEMORIES_VAULT_MANAGER.closeUploadModal()">
              <i class="fa-solid fa-xmark"></i> Cancel &amp; Return
            </button>
            <button type="submit" form="form-upload-memory" class="btn-fullscreen-submit" id="btn-submit-memory">
              <i class="fa-solid fa-paper-plane"></i> Post Memory to Wall
            </button>
          </div>
        </footer>
      </div>

      <!-- ===================================================================== -->
      <!-- 2. RICH SOCIAL MEDIA SHARE SHEET MODAL (LOTS OF OPTIONS)              -->
      <!-- ===================================================================== -->
      <div class="memories-modal-backdrop" id="modal-social-share" onclick="if(event.target===this) MEMORIES_VAULT_MANAGER.closeSocialShareModal()" role="dialog" aria-modal="true" aria-labelledby="social-share-heading">
        <div class="memories-modal-dialog social-share-dialog">
          <div class="memories-modal-header social-share-header">
            <div class="modal-header-titles">
              <h3 id="social-share-heading"><i class="fa-solid fa-share-nodes" style="color:#0284c7;"></i> Share Campus Memory</h3>
              <p>Connect and share with batchmates across social networks</p>
            </div>
            <button type="button" class="modal-close-btn" onclick="MEMORIES_VAULT_MANAGER.closeSocialShareModal()" aria-label="Close">&times;</button>
          </div>
          <div class="memories-modal-body social-share-body">
            <!-- Memory preview snippet -->
            <div class="social-share-preview-card">
              <img id="share-preview-thumb" src="" alt="Thumbnail" class="share-preview-thumb" onerror="this.src='og-preview-square.jpg';">
              <div class="share-preview-meta">
                <h5 id="share-preview-title">Campus Memory</h5>
                <span id="share-preview-author">By Alumnus</span>
                <p id="share-preview-story" class="share-preview-story"></p>
              </div>
            </div>

            <!-- Direct Permalink Box with 1-Click Copy -->
            <div class="share-link-box">
              <input type="text" id="share-permalink-input" class="share-link-input" readonly>
              <button type="button" class="btn-copy-link" id="btn-copy-share-link" onclick="MEMORIES_VAULT_MANAGER.copyShareInputLink()">
                <i class="fa-solid fa-copy"></i> <span id="copy-btn-text">Copy Link</span>
              </button>
            </div>

            <div class="social-options-title">
              <i class="fa-solid fa-paper-plane"></i> Choose Social Platform:
            </div>

            <!-- 12 Social Media Share Buttons -->
            <div class="social-share-grid">
              <button type="button" class="social-btn btn-wa" onclick="MEMORIES_VAULT_MANAGER.shareTo('whatsapp')">
                <i class="fa-brands fa-whatsapp"></i> <span>WhatsApp</span>
              </button>
              <button type="button" class="social-btn btn-wa-web" onclick="MEMORIES_VAULT_MANAGER.shareTo('whatsapp-web')">
                <i class="fa-brands fa-whatsapp"></i> <span>WA Web</span>
              </button>
              <button type="button" class="social-btn btn-fb" onclick="MEMORIES_VAULT_MANAGER.shareTo('facebook')">
                <i class="fa-brands fa-facebook"></i> <span>Facebook</span>
              </button>
              <button type="button" class="social-btn btn-twitter" onclick="MEMORIES_VAULT_MANAGER.shareTo('twitter')">
                <i class="fa-brands fa-x-twitter"></i> <span>X (Twitter)</span>
              </button>
              <button type="button" class="social-btn btn-linkedin" onclick="MEMORIES_VAULT_MANAGER.shareTo('linkedin')">
                <i class="fa-brands fa-linkedin"></i> <span>LinkedIn</span>
              </button>
              <button type="button" class="social-btn btn-telegram" onclick="MEMORIES_VAULT_MANAGER.shareTo('telegram')">
                <i class="fa-brands fa-telegram"></i> <span>Telegram</span>
              </button>
              <button type="button" class="social-btn btn-reddit" onclick="MEMORIES_VAULT_MANAGER.shareTo('reddit')">
                <i class="fa-brands fa-reddit-alien"></i> <span>Reddit</span>
              </button>
              <button type="button" class="social-btn btn-pinterest" onclick="MEMORIES_VAULT_MANAGER.shareTo('pinterest')">
                <i class="fa-brands fa-pinterest"></i> <span>Pinterest</span>
              </button>
              <button type="button" class="social-btn btn-email" onclick="MEMORIES_VAULT_MANAGER.shareTo('email')">
                <i class="fa-solid fa-envelope"></i> <span>Email</span>
              </button>
              <button type="button" class="social-btn btn-sms" onclick="MEMORIES_VAULT_MANAGER.shareTo('sms')">
                <i class="fa-solid fa-comment-sms"></i> <span>SMS</span>
              </button>
              <button type="button" class="social-btn btn-native-share" onclick="MEMORIES_VAULT_MANAGER.shareTo('native')">
                <i class="fa-solid fa-ellipsis"></i> <span>More Apps...</span>
              </button>
              <button type="button" class="social-btn btn-download-photo" onclick="MEMORIES_VAULT_MANAGER.downloadCurrentSharedPhoto()">
                <i class="fa-solid fa-download"></i> <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- ===================================================================== -->
      <!-- 3. ENHANCED LIGHTBOX VIEWER MODAL (FILMSTRIP, ZOOM, ROTATE, SLIDESHOW)-->
      <!-- ===================================================================== -->
      <div class="lightbox-backdrop" id="modal-memory-lightbox">
        <div class="lightbox-topbar">
          <div class="lightbox-meta-info">
            <div class="lightbox-meta-title-wrap">
              <h4 id="lightbox-title">Campus Memory</h4>
              <span class="lightbox-photo-counter" id="lightbox-photo-counter" style="display:none;">Photo 1 of 1</span>
            </div>
            <span id="lightbox-meta">By Author • Batch</span>
          </div>

          <div class="lightbox-topbar-actions">
            <!-- Direct Working WhatsApp Share Button -->
            <button type="button" class="lightbox-action-btn btn-lightbox-wa" onclick="MEMORIES_VAULT_MANAGER.shareActiveLightbox('whatsapp')" title="Direct WhatsApp Share">
              <i class="fa-brands fa-whatsapp"></i> <span>WhatsApp</span>
            </button>
            <!-- Rich Social Media Sharing with 12+ options -->
            <button type="button" class="lightbox-action-btn btn-lightbox-share" onclick="MEMORIES_VAULT_MANAGER.shareActiveLightbox('sheet')" title="Share via Social Media">
              <i class="fa-solid fa-share-nodes"></i> <span>Share</span>
            </button>
            <!-- Reliable Photo Download Button -->
            <button type="button" class="lightbox-action-btn" onclick="MEMORIES_VAULT_MANAGER.downloadActivePhoto()" title="Download High Quality Photo">
              <i class="fa-solid fa-download"></i> <span>Download</span>
            </button>
            <!-- Auto-Slideshow Play/Pause -->
            <button type="button" class="lightbox-action-btn" id="btn-slideshow-toggle" onclick="MEMORIES_VAULT_MANAGER.toggleSlideshow()" title="Play / Pause Slideshow">
              <i class="fa-solid fa-play"></i> <span>Play</span>
            </button>
            <!-- Zoom In -->
            <button type="button" class="lightbox-action-btn" onclick="MEMORIES_VAULT_MANAGER.zoomLightbox(0.25)" title="Zoom In Photo">
              <i class="fa-solid fa-magnifying-glass-plus"></i>
            </button>
            <!-- Rotate 90° -->
            <button type="button" class="lightbox-action-btn" onclick="MEMORIES_VAULT_MANAGER.rotateLightbox()" title="Rotate 90°">
              <i class="fa-solid fa-rotate-right"></i>
            </button>
            <!-- Close Button -->
            <button type="button" class="lightbox-action-btn btn-lightbox-close" onclick="MEMORIES_VAULT_MANAGER.closeLightbox()">&times; Close</button>
          </div>
        </div>

        <div class="lightbox-content-area" onclick="if(event.target===this) MEMORIES_VAULT_MANAGER.closeLightbox()">
          <button type="button" class="lightbox-nav-arrow lightbox-nav-prev" onclick="MEMORIES_VAULT_MANAGER.prevLightbox()">&lsaquo;</button>
          <img id="lightbox-img" class="lightbox-main-img" src="" alt="Enlarged photo">
          <button type="button" class="lightbox-nav-arrow lightbox-nav-next" onclick="MEMORIES_VAULT_MANAGER.nextLightbox()">&rsaquo;</button>
        </div>

        <!-- Lightbox Multi-Photo Filmstrip Bar -->
        <div class="lightbox-filmstrip-bar hidden" id="lightbox-filmstrip-bar">
          <!-- Dynamic thumbnails populated when multiple photos exist -->
        </div>

        <div class="lightbox-caption-bar" id="lightbox-story">
          Cherished memory story will appear here.
        </div>
      </div>
    `;

    document.body.appendChild(modalContainer);

    // Setup drag & drop
    setupDropzone();
  }

  function setupDropzone() {
    const dropzone = document.getElementById('memory-dropzone');
    if (!dropzone) return;

    ['dragenter', 'dragover'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.add('drag-over');
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.remove('drag-over');
      }, false);
    });

    dropzone.addEventListener('drop', (e) => {
      const files = e.dataTransfer.files;
      if (files && files.length > 0) {
        processSelectedFiles(files);
      }
    }, false);
  }

  // Process multiple selected image files
  async function processSelectedFiles(files) {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file && file.type && file.type.startsWith('image/')) {
        try {
          const comp = await compressImage(file);
          stagedImagesList.push(comp);
        } catch (err) {
          console.warn("Image compression error:", err);
        }
      }
    }
    renderStagedPhotosPreview();
  }

  // 10b. Top Live Memories Marquee Bar Renderer
  function renderTopMemoriesMarquee() {
    const track = document.getElementById('memories-marquee-track');
    if (!track) return;

    const list = getStoredMemories();
    if (!list || list.length === 0) return;

    const itemsHtml = list.slice(0, 10).map(m => {
      const photos = getMemoryPhotos(m);
      const photoUrl = photos[0];
      const title = m.title || "Campus Memory";
      const batch = m.batch || "Alumni";
      const author = m.author || "Alumnus";
      const cat = (m.category || "archives").toUpperCase();
      const count = photos.length;

      return `
        <div class="memories-marquee-item" onclick="MEMORIES_VAULT_MANAGER.openLightbox('${m.id}', 0)" title="Click to view full photo">
          <img src="${photoUrl}" alt="${escapeHtml(title)}" class="memories-marquee-thumb" onerror="this.onerror=null;this.src='og-preview-square.jpg';">
          <span class="memories-marquee-badge"><i class="fa-solid fa-camera-retro"></i> ${count > 1 ? `${count} Photos` : 'Photo'}</span>
          <span class="memories-marquee-title">${escapeHtml(title)}</span>
          <span class="memories-marquee-batch">(${escapeHtml(batch)})</span>
          <span class="memories-marquee-author">&mdash; ${escapeHtml(author)}</span>
          <span class="memories-marquee-tag-cat">${cat}</span>
        </div>
      `;
    }).join("");

    // Repeat for smooth infinite scroll
    track.innerHTML = itemsHtml + itemsHtml;
  }

  // Render Staged Multi-Photos in Upload Modal
  function renderStagedPhotosPreview() {
    const container = document.getElementById('staged-photos-container');
    const grid = document.getElementById('staged-photos-grid');
    const countPill = document.getElementById('staged-count-pill');
    if (!container || !grid) return;

    if (stagedImagesList.length === 0) {
      container.style.display = 'none';
      grid.innerHTML = '';
      return;
    }

    container.style.display = 'block';
    if (countPill) {
      countPill.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${stagedImagesList.length} Photo${stagedImagesList.length > 1 ? 's' : ''} Selected`;
    }

    grid.innerHTML = stagedImagesList.map((item, idx) => `
      <div class="staged-photo-card">
        <img src="${item.dataUrl}" alt="Staged Photo #${idx + 1}" class="staged-photo-img" onerror="this.src='og-preview-square.jpg';">
        ${idx === 0 ? `<span class="staged-photo-primary-badge">Cover</span>` : ''}
        ${item.isGooglePhotos ? `<span class="staged-gphoto-tag"><i class="fa-brands fa-google"></i> G-Photo</span>` : ''}
        <button type="button" class="btn-remove-staged" onclick="MEMORIES_VAULT_MANAGER.removeStagedPhoto(${idx})" title="Remove photo">&times;</button>
      </div>
    `).join('') + `
      <div class="staged-add-more-card" onclick="document.getElementById('memory-file-input').click()">
        <i class="fa-solid fa-plus"></i>
        <span>Add More</span>
      </div>
    `;
  }

  // 11. Public Manager API
  window.MEMORIES_VAULT_MANAGER = {
    init: function() {
      injectModals();
      renderHomeSwiggyHub();
      enhanceSwiggyNavbarMemories();
      renderMemoriesWall();
      renderTopMemoriesMarquee();

      // Check URL permalink hash (e.g. #memories?id=mem-123)
      if (window.location.hash && window.location.hash.includes('id=')) {
        const match = window.location.hash.match(/id=([^&]+)/);
        if (match && match[1]) {
          setTimeout(() => {
            this.openLightbox(match[1], 0);
          }, 450);
        }
      }
    },

    // View Mode Switcher ('grid' vs 'tree')
    setViewMode: function(mode) {
      currentViewMode = mode;
      const btnGrid = document.getElementById('btn-view-grid');
      const btnTree = document.getElementById('btn-view-tree');
      if (btnGrid) btnGrid.classList.toggle('active', mode === 'grid');
      if (btnTree) btnTree.classList.toggle('active', mode === 'tree');
      renderMemoriesWall();
    },

    switchToTreeView: function(memoryId, event) {
      if (event) event.stopPropagation();
      this.setViewMode('tree');
      if (memoryId) {
        setTimeout(() => {
          const itemEl = document.querySelector(`.tree-memory-item img[alt*="${memoryId}"]`);
          if (itemEl) itemEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 200);
      }
    },

    // Tree View Expand/Collapse Handlers
    toggleTreeNode: function(nodeId) {
      const node = document.getElementById(nodeId);
      if (node) node.classList.toggle('is-open');
    },

    expandAllTreeNodes: function() {
      document.querySelectorAll('.tree-batch-node').forEach(node => node.classList.add('is-open'));
    },

    collapseAllTreeNodes: function() {
      document.querySelectorAll('.tree-batch-node').forEach(node => node.classList.remove('is-open'));
    },

    // Card Multi-Photo Expand / Collapse
    toggleCardPhotosExpand: function(id, event) {
      if (event) event.stopPropagation();
      const gallery = document.getElementById(`card-gallery-${id}`);
      const btn = document.getElementById(`btn-expand-${id}`);
      if (!gallery) return;

      const isHidden = gallery.classList.contains('hidden');
      if (isHidden) {
        gallery.classList.remove('hidden');
        if (btn) {
          btn.classList.add('is-expanded');
          btn.innerHTML = `<i class="fa-solid fa-chevron-up"></i> <span class="expand-text">Collapse Photos</span>`;
        }
      } else {
        gallery.classList.add('hidden');
        if (btn) {
          btn.classList.remove('is-expanded');
          const count = gallery.querySelectorAll('.card-mini-thumb').length;
          btn.innerHTML = `<i class="fa-solid fa-chevron-down"></i> <span class="expand-text">View All Photos (${count})</span>`;
        }
      }
    },

    // Expand / Collapse all multi-photos across all cards
    toggleAllCardsPhotos: function() {
      allPhotosExpanded = !allPhotosExpanded;
      const btn = document.getElementById('btn-toggle-all-photos');
      if (btn) {
        btn.innerHTML = allPhotosExpanded 
          ? `<i class="fa-solid fa-compress"></i> <span>Collapse All Photos</span>`
          : `<i class="fa-solid fa-up-right-and-down-left-from-center"></i> <span>Expand All Photos</span>`;
      }
      renderMemoriesWall();
    },

    // Fullscreen Upload Modal Handlers
    openUploadModal: function() {
      try {
        if (typeof getMobileAuthSession === "function") {
          const s = getMobileAuthSession();
          if (s && s.fullName) {
            const a = document.getElementById('upload-author');
            if (a && !a.value) a.value = s.fullName;
          }
        }
      } catch (e) {}

      const modal = document.getElementById('modal-upload-memory');
      if (modal) {
        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      }
    },

    closeUploadModal: function() {
      const modal = document.getElementById('modal-upload-memory');
      if (modal) {
        modal.classList.remove('is-open');
        document.body.style.overflow = '';
      }
      this.clearAllStagedPhotos();
    },

    handleMultiFileSelect: function(e) {
      const files = e.target.files;
      if (files && files.length > 0) {
        processSelectedFiles(files);
      }
    },

    addGooglePhotosLink: function() {
      const input = document.getElementById('google-photos-input');
      if (!input) return;
      const url = input.value.trim();
      if (!url) {
        alert("Please paste a valid Google Photos or image link.");
        return;
      }
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        alert("Please enter a valid link starting with https:// or http://");
        return;
      }

      stagedImagesList.push({
        dataUrl: url,
        name: "Google Photo",
        isExternalLink: true,
        isGooglePhotos: url.includes('google') || url.includes('goo.gl')
      });

      input.value = "";
      renderStagedPhotosPreview();
      if (typeof showAppToast === "function") {
        showAppToast("📸 Google Photos link added to upload album!");
      }
    },

    removeStagedPhoto: function(idx) {
      if (idx >= 0 && idx < stagedImagesList.length) {
        stagedImagesList.splice(idx, 1);
        renderStagedPhotosPreview();
      }
    },

    clearAllStagedPhotos: function() {
      stagedImagesList = [];
      renderStagedPhotosPreview();
      const fileInput = document.getElementById('memory-file-input');
      if (fileInput) fileInput.value = "";
      const cameraInput = document.getElementById('memory-camera-input');
      if (cameraInput) cameraInput.value = "";
    },

    handleFormSubmit: async function(e) {
      e.preventDefault();
      const submitBtn = document.getElementById('btn-submit-memory');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Saving Memory...';
      }

      const category = (document.querySelector('input[name="uploadCategory"]:checked') || {}).value || "campus";
      const title = (document.getElementById('upload-title') || {}).value.trim();
      const batch = (document.getElementById('upload-batch') || {}).value.trim();
      const story = (document.getElementById('upload-story') || {}).value.trim();
      const author = (document.getElementById('upload-author') || {}).value.trim();
      const location = (document.getElementById('upload-location') || {}).value.trim() || "India";

      if (!title || !batch || !story || !author) {
        alert("Please fill in all required fields.");
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Post Memory to Wall';
        }
        return;
      }

      const memId = "mem-" + Date.now();
      const dateStr = new Date().toISOString().split("T")[0];

      // Extract images array from staged list
      const imagesArr = stagedImagesList.map(item => item.dataUrl);
      const primaryImg = imagesArr.length > 0 ? imagesArr[0] : "og-preview-square.jpg";

      const newMemory = {
        id: memId,
        title: title,
        category: category,
        batch: batch,
        author: author,
        location: location,
        date: dateStr,
        imageUrl: primaryImg,
        images: imagesArr.length > 0 ? imagesArr : [primaryImg],
        story: story,
        text: story,
        likes: 1
      };

      const list = getStoredMemories();
      list.unshift(newMemory);
      saveMemories(list);
      renderMemoriesWall();

      // Immediately flash and update the top campus photos marquee bar
      const marqueeBar = document.getElementById('memories-top-marquee-bar');
      if (marqueeBar) {
        marqueeBar.classList.add('flash-highlight-new-photo');
        setTimeout(() => marqueeBar.classList.remove('flash-highlight-new-photo'), 6000);
      }
      renderTopMemoriesMarquee();

      // Cloud background sync
      const syncEngine = CONFIG.syncSystem();
      if (syncEngine && syncEngine.submitMemoryToCloud) {
        try {
          syncEngine.submitMemoryToCloud({
            id: memId,
            author: author,
            batch: batch,
            location: location,
            text: story,
            title: title,
            category: category,
            fileName: `memory_${memId}.jpg`,
            base64Data: primaryImg
          });
        } catch (uploadErr) {
          console.warn("Background cloud sync warning:", uploadErr);
        }
      }

      this.closeUploadModal();
      document.getElementById('form-upload-memory').reset();

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Post Memory to Wall';
      }

      if (typeof showAppToast === "function") {
        showAppToast(`🎉 Memory '${title}' posted successfully with ${imagesArr.length} photo(s)!`);
      } else {
        alert(`Memory '${title}' posted successfully!`);
      }
    },

    toggleLike: function(id, event) {
      if (event) event.stopPropagation();
      const list = getStoredMemories();
      const item = list.find(m => m.id === id);
      if (!item) return;

      const btn = event ? event.currentTarget : null;
      item.likes = (item.likes || 0) + 1;
      saveMemories(list);

      const countEl = document.getElementById(`like-count-${id}`);
      if (countEl) countEl.textContent = item.likes;
      if (btn) btn.classList.add('liked');
    },

    copyLink: function(id, event) {
      if (event) event.stopPropagation();
      const permalink = window.location.origin + window.location.pathname + `#memories?id=${id}`;
      navigator.clipboard.writeText(permalink).then(() => {
        if (typeof showAppToast === "function") {
          showAppToast("🔗 Memory link copied to clipboard!");
        } else {
          alert("Link copied: " + permalink);
        }
      }).catch(() => {
        prompt("Copy direct memory link:", permalink);
      });
    },

    // =========================================================================
    // SOCIAL MEDIA SHARE SYSTEM (LOTS OF OPTIONS)
    // =========================================================================
    openSocialShareModal: function(id, event) {
      if (event) event.stopPropagation();
      const list = getStoredMemories();
      const item = id ? list.find(m => m.id === id) : list.find(m => m.id === activeLightboxMemoryId);
      if (!item) return;

      activeShareMemory = item;
      const permalink = window.location.origin + window.location.pathname + `#memories?id=${item.id}`;
      const photos = getMemoryPhotos(item);

      const thumb = document.getElementById('share-preview-thumb');
      const title = document.getElementById('share-preview-title');
      const author = document.getElementById('share-preview-author');
      const story = document.getElementById('share-preview-story');
      const input = document.getElementById('share-permalink-input');
      const copyBtn = document.getElementById('btn-copy-share-link');

      if (thumb) thumb.src = photos[0];
      if (title) title.textContent = item.title || "Campus Memory";
      if (author) author.textContent = `Shared by ${item.author} (${item.batch})`;
      if (story) story.textContent = `"${item.story || item.text}"`;
      if (input) input.value = permalink;
      if (copyBtn) {
        copyBtn.classList.remove('copied');
        const copyText = document.getElementById('copy-btn-text');
        if (copyText) copyText.textContent = "Copy Link";
      }

      const modal = document.getElementById('modal-social-share');
      if (modal) modal.classList.add('is-open');
    },

    closeSocialShareModal: function() {
      const modal = document.getElementById('modal-social-share');
      if (modal) modal.classList.remove('is-open');
    },

    copyShareInputLink: function() {
      const input = document.getElementById('share-permalink-input');
      if (!input) return;
      input.select();
      input.setSelectionRange(0, 99999);
      navigator.clipboard.writeText(input.value).then(() => {
        const copyBtn = document.getElementById('btn-copy-share-link');
        const copyText = document.getElementById('copy-btn-text');
        if (copyBtn) copyBtn.classList.add('copied');
        if (copyText) copyText.textContent = "Copied! ✓";
        if (typeof showAppToast === "function") showAppToast("✅ Link copied to clipboard!");
      });
    },

    shareTo: function(platform) {
      const item = activeShareMemory || (filteredMemoriesCache.find(m => m.id === activeLightboxMemoryId));
      if (!item) return;

      const permalink = window.location.origin + window.location.pathname + `#memories?id=${item.id}`;
      const title = item.title || "Campus Memory";
      const authorBatch = `${item.author} (${item.batch})`;
      const cleanStory = (item.story || item.text || "").slice(0, 160);
      const shareMessage = `🎓 *${title}* \nShared by ${authorBatch} on ${CONFIG.name} Alumni Portal\n\n"${cleanStory}..."\n\n📸 View full memories & photo album: ${permalink}`;
      const encodedMsg = encodeURIComponent(shareMessage);
      const encodedUrl = encodeURIComponent(permalink);
      const encodedTitle = encodeURIComponent(title);

      switch (platform) {
        case 'whatsapp':
          window.open(`https://api.whatsapp.com/send?text=${encodedMsg}`, '_blank');
          break;
        case 'whatsapp-web':
          window.open(`https://web.whatsapp.com/send?text=${encodedMsg}`, '_blank');
          break;
        case 'facebook':
          window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedTitle}`, '_blank');
          break;
        case 'twitter':
          window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`📸 ${title} - ${authorBatch}`)}&url=${encodedUrl}`, '_blank');
          break;
        case 'linkedin':
          window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, '_blank');
          break;
        case 'telegram':
          window.open(`https://t.me/share/url?url=${encodedUrl}&text=${encodedMsg}`, '_blank');
          break;
        case 'reddit':
          window.open(`https://reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`, '_blank');
          break;
        case 'pinterest': {
          const photos = getMemoryPhotos(item);
          window.open(`https://pinterest.com/pin/create/button/?url=${encodedUrl}&media=${encodeURIComponent(photos[0])}&description=${encodedTitle}`, '_blank');
          break;
        }
        case 'email':
          window.open(`mailto:?subject=${encodedTitle}&body=${encodedMsg}`, '_self');
          break;
        case 'sms':
          window.open(`sms:?body=${encodeURIComponent(`${title} - View here: ${permalink}`)}`, '_self');
          break;
        case 'native':
          if (navigator.share) {
            navigator.share({
              title: title,
              text: shareMessage,
              url: permalink
            }).catch(() => {});
          } else {
            this.copyShareInputLink();
          }
          break;
        default:
          window.open(`https://api.whatsapp.com/send?text=${encodedMsg}`, '_blank');
      }
    },

    downloadCurrentSharedPhoto: function() {
      const item = activeShareMemory;
      if (!item) return;
      const photos = getMemoryPhotos(item);
      const photoUrl = photos[0];
      const filename = (item.title || "memory").toLowerCase().replace(/[^a-z0-9]/g, "_") + ".jpg";
      this.triggerDirectDownload(photoUrl, filename);
    },

    // Reliable image download with canvas / blob fallback
    triggerDirectDownload: function(url, filename) {
      if (!url) return;
      if (url.startsWith('data:')) {
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        if (typeof showAppToast === "function") showAppToast("📥 Photo downloaded successfully!");
        return;
      }

      fetch(url)
        .then(res => res.blob())
        .then(blob => {
          const blobUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = blobUrl;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(blobUrl);
          if (typeof showAppToast === "function") showAppToast("📥 Photo downloaded successfully!");
        })
        .catch(() => {
          // Direct fallback
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          a.target = '_blank';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
    },

    // =========================================================================
    // LIGHTBOX CONTROLS (FILMSTRIP, ZOOM, ROTATE, SLIDESHOW)
    // =========================================================================
    openLightbox: function(id, photoIdx = 0) {
      activeLightboxMemoryId = id;
      activeLightboxPhotoIdx = photoIdx;
      currentZoomLevel = 1;
      currentRotation = 0;
      this.updateLightboxDisplay();

      const modal = document.getElementById('modal-memory-lightbox');
      if (modal) {
        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      }
    },

    closeLightbox: function() {
      if (slideshowInterval) {
        clearInterval(slideshowInterval);
        slideshowInterval = null;
      }
      const modal = document.getElementById('modal-memory-lightbox');
      if (modal) {
        modal.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    },

    prevLightbox: function() {
      const item = filteredMemoriesCache.find(m => m.id === activeLightboxMemoryId);
      if (!item) return;
      const photos = getMemoryPhotos(item);

      if (photos.length > 1 && activeLightboxPhotoIdx > 0) {
        activeLightboxPhotoIdx--;
        this.updateLightboxDisplay();
      } else {
        // Switch to previous memory in list
        const curIdx = filteredMemoriesCache.findIndex(m => m.id === activeLightboxMemoryId);
        if (curIdx > 0) {
          activeLightboxMemoryId = filteredMemoriesCache[curIdx - 1].id;
        } else {
          activeLightboxMemoryId = filteredMemoriesCache[filteredMemoriesCache.length - 1].id;
        }
        activeLightboxPhotoIdx = 0;
        this.updateLightboxDisplay();
      }
    },

    nextLightbox: function() {
      const item = filteredMemoriesCache.find(m => m.id === activeLightboxMemoryId);
      if (!item) return;
      const photos = getMemoryPhotos(item);

      if (photos.length > 1 && activeLightboxPhotoIdx < photos.length - 1) {
        activeLightboxPhotoIdx++;
        this.updateLightboxDisplay();
      } else {
        // Switch to next memory in list
        const curIdx = filteredMemoriesCache.findIndex(m => m.id === activeLightboxMemoryId);
        if (curIdx < filteredMemoriesCache.length - 1) {
          activeLightboxMemoryId = filteredMemoriesCache[curIdx + 1].id;
        } else {
          activeLightboxMemoryId = filteredMemoriesCache[0].id;
        }
        activeLightboxPhotoIdx = 0;
        this.updateLightboxDisplay();
      }
    },

    selectLightboxPhoto: function(idx) {
      activeLightboxPhotoIdx = idx;
      this.updateLightboxDisplay();
    },

    updateLightboxDisplay: function() {
      const item = filteredMemoriesCache.find(m => m.id === activeLightboxMemoryId);
      if (!item) return;

      const photos = getMemoryPhotos(item);
      if (activeLightboxPhotoIdx >= photos.length) activeLightboxPhotoIdx = 0;

      const activePhoto = photos[activeLightboxPhotoIdx];
      const img = document.getElementById('lightbox-img');
      const title = document.getElementById('lightbox-title');
      const counter = document.getElementById('lightbox-photo-counter');
      const meta = document.getElementById('lightbox-meta');
      const story = document.getElementById('lightbox-story');
      const filmstrip = document.getElementById('lightbox-filmstrip-bar');

      if (img) {
        img.src = activePhoto;
        img.style.transform = `scale(${currentZoomLevel}) rotate(${currentRotation}deg)`;
      }
      if (title) title.textContent = item.title || "Campus Memory";
      if (counter) {
        if (photos.length > 1) {
          counter.style.display = 'inline-block';
          counter.textContent = `Photo ${activeLightboxPhotoIdx + 1} of ${photos.length}`;
        } else {
          counter.style.display = 'none';
        }
      }
      if (meta) meta.textContent = `By ${item.author} (${item.batch}) • ${item.location || 'India'} • ${item.date || ''}`;
      if (story) story.textContent = `"${item.story || item.text}"`;

      // Update filmstrip
      if (filmstrip) {
        if (photos.length > 1) {
          filmstrip.classList.remove('hidden');
          filmstrip.innerHTML = photos.map((p, idx) => `
            <img src="${p}" alt="Photo ${idx + 1}" class="lightbox-filmstrip-thumb ${idx === activeLightboxPhotoIdx ? 'active' : ''}" onclick="MEMORIES_VAULT_MANAGER.selectLightboxPhoto(${idx})">
          `).join('');
        } else {
          filmstrip.classList.add('hidden');
        }
      }
    },

    zoomLightbox: function(delta) {
      currentZoomLevel = Math.max(0.5, Math.min(3, currentZoomLevel + delta));
      const img = document.getElementById('lightbox-img');
      if (img) img.style.transform = `scale(${currentZoomLevel}) rotate(${currentRotation}deg)`;
    },

    rotateLightbox: function() {
      currentRotation = (currentRotation + 90) % 360;
      const img = document.getElementById('lightbox-img');
      if (img) img.style.transform = `scale(${currentZoomLevel}) rotate(${currentRotation}deg)`;
    },

    toggleSlideshow: function() {
      const btn = document.getElementById('btn-slideshow-toggle');
      if (slideshowInterval) {
        clearInterval(slideshowInterval);
        slideshowInterval = null;
        if (btn) btn.innerHTML = '<i class="fa-solid fa-play"></i> <span>Play</span>';
        if (typeof showAppToast === "function") showAppToast("⏸ Slideshow paused");
      } else {
        slideshowInterval = setInterval(() => {
          this.nextLightbox();
        }, 3500);
        if (btn) btn.innerHTML = '<i class="fa-solid fa-pause"></i> <span>Pause</span>';
        if (typeof showAppToast === "function") showAppToast("▶ Slideshow started");
      }
    },

    downloadActivePhoto: function() {
      const item = filteredMemoriesCache.find(m => m.id === activeLightboxMemoryId);
      if (!item) return;
      const photos = getMemoryPhotos(item);
      const photoUrl = photos[activeLightboxPhotoIdx] || photos[0];
      const filename = `${(item.title || "memory").toLowerCase().replace(/[^a-z0-9]/g, "_")}_${activeLightboxPhotoIdx + 1}.jpg`;
      this.triggerDirectDownload(photoUrl, filename);
    },

    shareActiveLightbox: function(type) {
      const item = filteredMemoriesCache.find(m => m.id === activeLightboxMemoryId);
      if (!item) return;

      if (type === 'whatsapp') {
        activeShareMemory = item;
        this.shareTo('whatsapp');
      } else {
        this.openSocialShareModal(item.id);
      }
    },

    deleteMemory: function(id, event) {
      if (event) event.stopPropagation();
      
      if (!isSuperAdmin()) {
        const pwd = prompt("Enter Super Admin Password to delete this memory:");
        if (pwd !== "vira") {
          alert("Unauthorized: Incorrect password.");
          return;
        }
        adminModeEnabled = true;
      }

      const list = getStoredMemories();
      const item = list.find(m => m.id === id);
      if (!item) return;

      if (!confirm(`Are you sure you want to delete memory: "${item.title || item.text}"?`)) {
        return;
      }

      const updated = list.filter(m => m.id !== id);
      saveMemories(updated);
      renderMemoriesWall();

      if (typeof showAppToast === "function") {
        showAppToast("🗑️ Memory deleted successfully.");
      } else {
        alert("Memory deleted successfully.");
      }
    },

    // Legacy Drive Folder link compatibility
    openDriveFolder: function(event) {
      if (event) event.stopPropagation();
      window.open(CONFIG.driveUrl, '_blank');
    },

    // Backup & Export
    exportJson: function() {
      const list = getStoredMemories();
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(list, null, 2));
      const a = document.createElement('a');
      a.href = dataStr;
      a.download = `${CONFIG.code.toLowerCase()}_memories_vault_${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      if (typeof showAppToast === "function") showAppToast("📥 Memories JSON backup downloaded!");
    },

    exportCsv: function() {
      const list = getStoredMemories();
      let csv = "Memory ID,Title,Category,Batch,Author,Location,Date,Likes,Story\r\n";
      list.forEach(m => {
        csv += `"${m.id}","${(m.title||'').replace(/"/g, '""')}","${m.category||''}","${(m.batch||'').replace(/"/g, '""')}","${(m.author||'').replace(/"/g, '""')}","${(m.location||'').replace(/"/g, '""')}","${m.date||''}","${m.likes||0}","${(m.story||m.text||'').replace(/"/g, '""')}"\r\n`;
      });
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${CONFIG.code.toLowerCase()}_memories_directory_${new Date().toISOString().split("T")[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      if (typeof showAppToast === "function") showAppToast("📊 Memories CSV Spreadsheet downloaded!");
    },

    printAlbum: function() {
      window.print();
    },

    restoreSampleAlbum: function() {
      if (confirm(`Load curated historic photos and memories album for ${CONFIG.name}?`)) {
        const seed = CURATED_HISTORIC_SEEDS[CONFIG.code] || CURATED_HISTORIC_SEEDS.ACAS;
        saveMemories(seed);
        renderMemoriesWall();
        if (typeof showAppToast === "function") showAppToast("✨ Historic sample memories album loaded!");
      }
    },

    importJsonFile: function(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target.result);
          if (Array.isArray(parsed)) {
            const list = getStoredMemories();
            const existingIds = new Set(list.map(m => m.id));
            let addedCount = 0;
            parsed.forEach(p => {
              if (p && p.id && !existingIds.has(p.id)) {
                list.unshift(p);
                existingIds.add(p.id);
                addedCount++;
              }
            });
            saveMemories(list);
            renderMemoriesWall();
            alert(`Successfully imported ${addedCount} memories!`);
          } else {
            alert("Invalid JSON format. Expected an array of memories.");
          }
        } catch (err) {
          alert("Error parsing JSON file: " + err.message);
        }
      };
      reader.readAsText(file);
    },

    toggleAdminMode: function() {
      if (!adminModeEnabled) {
        const pwd = prompt("Enter Super Admin Password for Moderation Controls:");
        if (pwd === "vira") {
          adminModeEnabled = true;
          alert("Admin Moderation Mode Enabled. Delete buttons are now active on all memory cards.");
        } else {
          alert("Unauthorized: Incorrect password.");
          return;
        }
      } else {
        adminModeEnabled = false;
        alert("Admin Moderation Mode Disabled.");
      }
      renderMemoriesWall();
    }
  };

  // 12. Global Handlers for HTML Inline triggers
  window.filterMemoriesCategory = function(cat) {
    currentCategory = cat;
    document.querySelectorAll('.memories-category-nav .cat-pill').forEach(btn => {
      if (btn.getAttribute('data-cat') === cat) btn.classList.add('active');
      else btn.classList.remove('active');
    });
    renderMemoriesWall();
  };

  window.handleMemoriesSearch = function(val) {
    currentSearchQuery = val || "";
    const clearBtn = document.getElementById('memories-search-clear');
    if (clearBtn) clearBtn.style.display = currentSearchQuery ? 'block' : 'none';
    renderMemoriesWall();
  };

  window.clearMemoriesSearch = function() {
    const input = document.getElementById('memories-search-input');
    if (input) input.value = "";
    handleMemoriesSearch("");
  };

  window.handleMemoriesBatchFilter = function(val) {
    currentBatchFilter = val || "all";
    renderMemoriesWall();
  };

  window.setMemoriesViewMode = function(mode) {
    window.MEMORIES_VAULT_MANAGER.setViewMode(mode);
  };

  window.toggleAllMemoriesPhotos = function() {
    window.MEMORIES_VAULT_MANAGER.toggleAllCardsPhotos();
  };

  window.openUploadMemoryModal = function() {
    window.MEMORIES_VAULT_MANAGER.openUploadModal();
  };

  window.openDriveMediaFolder = function() {
    window.MEMORIES_VAULT_MANAGER.openDriveFolder();
  };

  window.toggleMemoriesToolsDropdown = function(e) {
    if (e) e.stopPropagation();
    const menu = document.getElementById('memories-tools-menu');
    if (menu) menu.classList.toggle('hidden');
  };

  window.exportMemoriesJson = function() {
    toggleMemoriesToolsDropdown();
    window.MEMORIES_VAULT_MANAGER.exportJson();
  };

  window.exportMemoriesCsv = function() {
    toggleMemoriesToolsDropdown();
    window.MEMORIES_VAULT_MANAGER.exportCsv();
  };

  window.printMemoriesAlbum = function() {
    toggleMemoriesToolsDropdown();
    window.MEMORIES_VAULT_MANAGER.printAlbum();
  };

  window.triggerImportMemoriesJson = function() {
    toggleMemoriesToolsDropdown();
    const input = document.getElementById('memories-json-import-input');
    if (input) input.click();
  };

  window.handleImportMemoriesFile = function(e) {
    window.MEMORIES_VAULT_MANAGER.importJsonFile(e);
  };

  window.restoreSampleHistoricMemories = function() {
    toggleMemoriesToolsDropdown();
    window.MEMORIES_VAULT_MANAGER.restoreSampleAlbum();
  };

  window.toggleAdminDeleteMode = function() {
    toggleMemoriesToolsDropdown();
    window.MEMORIES_VAULT_MANAGER.toggleAdminMode();
  };

  // Close tools dropdown when clicking outside
  document.addEventListener('click', (e) => {
    const wrapper = document.querySelector('.memories-tools-dropdown-wrapper');
    if (wrapper && !wrapper.contains(e.target)) {
      const menu = document.getElementById('memories-tools-menu');
      if (menu) menu.classList.add('hidden');
    }
  });

  // Keyboard navigation for lightbox & modals
  document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('modal-memory-lightbox');
    const uploadModal = document.getElementById('modal-upload-memory');
    const shareModal = document.getElementById('modal-social-share');

    if (lightbox && lightbox.classList.contains('is-open')) {
      if (e.key === 'Escape') window.MEMORIES_VAULT_MANAGER.closeLightbox();
      else if (e.key === 'ArrowLeft') window.MEMORIES_VAULT_MANAGER.prevLightbox();
      else if (e.key === 'ArrowRight') window.MEMORIES_VAULT_MANAGER.nextLightbox();
    } else if (uploadModal && uploadModal.classList.contains('is-open')) {
      if (e.key === 'Escape') window.MEMORIES_VAULT_MANAGER.closeUploadModal();
    } else if (shareModal && shareModal.classList.contains('is-open')) {
      if (e.key === 'Escape') window.MEMORIES_VAULT_MANAGER.closeSocialShareModal();
    }
  });

  // Backward compatibility aliases
  window.renderMemoriesWall = renderMemoriesWall;
  window.renderMemoriesGrid = renderMemoriesWall;

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.MEMORIES_VAULT_MANAGER.init());
  } else {
    setTimeout(() => window.MEMORIES_VAULT_MANAGER.init(), 100);
  }

})();
