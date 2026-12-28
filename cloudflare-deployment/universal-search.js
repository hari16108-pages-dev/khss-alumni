/**
 * ==============================================================================
 * UNIVERSAL PORTAL SEARCH ENGINE
 * Shared module across AUPA, Aditanar (ACAS), KHSS, and NITT Alumni Portals.
 * Searches across Alumni Directory, Memories, Jobs, Community Discussions,
 * Conference & Chat Channels/Messages, Batches, Sections, and Page Content.
 * ==============================================================================
 */
(function () {
  'use strict';

  function detectPortalConfig() {
    const title = (document.title || '').toLowerCase();
    const href = (window.location.href || '').toLowerCase();

    if (
      typeof ACAS_LIVE_SYNC_SYSTEM !== 'undefined' ||
      title.includes('aditanar') ||
      href.includes('aditanar') ||
      href.includes('acas')
    ) {
      return {
        code: 'ACAS',
        memoriesKey: 'acas_memories_database_v1',
        jobsKey: 'acas_jobs_board_v1',
        messagesKey: 'acas_universal_messages',
        marqueeText:
          'Search anything inside ACAS \u2022 Alumni names, batches, Prof. Madhavan, Tiruchendur, jobs, memories, discussions, chat & sections...'
      };
    }

    if (
      typeof RECMME_LIVE_SYNC_SYSTEM !== 'undefined' ||
      title.includes('nit') ||
      title.includes('rec') ||
      href.includes('nitt') ||
      href.includes('recmme')
    ) {
      return {
        code: 'NITT',
        memoriesKey: 'recmme_memories_database_v1',
        jobsKey: 'recmme_jobs_board_v1',
        messagesKey: 'recmme_universal_messages',
        marqueeText:
          'Search anything inside RECMME \u2022 Alumni names, batches, Dr. Sankaranarayanan, Trichy MME, jobs, memories, discussions & chat...'
      };
    }

    if (
      typeof KHSS_LIVE_SYNC_SYSTEM !== 'undefined' ||
      title.includes('kamlavati') ||
      title.includes('khss') ||
      href.includes('khss') ||
      href.includes('sahupuram')
    ) {
      return {
        code: 'KHSS',
        memoriesKey: 'khss_memories_database_v1',
        jobsKey: 'khss_jobs_board_v1',
        messagesKey: 'khss_universal_messages',
        marqueeText:
          'Search anything inside KHSS \u2022 Alumni names, batches, Sahupuram, Principal Paulasir, jobs, memories, discussions & chat...'
      };
    }

    return {
      code: 'AUPA',
      memoriesKey: 'aupa_memories_database_v1',
      jobsKey: 'aupa_jobs_board_v1',
      messagesKey: 'aupa_universal_messages',
      marqueeText:
        'Search anything inside AUPA \u2022 Alumni, batches, Prof. Asokamani, CSIR-NET, shared labs, jobs, memories, discussions, library & voting...'
    };
  }

  const CONFIG = detectPortalConfig();

  const CATEGORY_META = {
    all: { label: 'All', icon: 'fa-solid fa-layer-group' },
    alumni: { label: 'Alumni', icon: 'fa-solid fa-user-graduate', css: 'cat-alumni' },
    memories: { label: 'Memories', icon: 'fa-solid fa-camera-retro', css: 'cat-memories' },
    jobs: { label: 'Jobs', icon: 'fa-solid fa-briefcase', css: 'cat-jobs' },
    discussions: { label: 'Discussions', icon: 'fa-solid fa-comments', css: 'cat-discussions' },
    chat: { label: 'Chat & Calls', icon: 'fa-solid fa-headset', css: 'cat-chat' },
    sections: { label: 'Sections & Info', icon: 'fa-solid fa-compass', css: 'cat-sections' }
  };

  let activeCategory = 'all';
  let activeIndex = -1;
  let currentMatches = [];
  let cachedDomIndex = null;
  let cachedDomTime = 0;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlightTerms(text, terms) {
    const clean = String(text || '');
    if (!clean) return '';
    if (!terms || !terms.length) return escapeHtml(clean);
    const pattern = terms
      .filter(Boolean)
      .sort((a, b) => b.length - a.length)
      .map(escapeRegExp)
      .join('|');
    if (!pattern) return escapeHtml(clean);
    const regex = new RegExp(`(${pattern})`, 'gi');
    const parts = clean.split(regex);
    return parts
      .map((part, idx) => (idx % 2 === 1 ? `<mark>${escapeHtml(part)}</mark>` : escapeHtml(part)))
      .join('');
  }

  function readJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function isSessionAdminOrLoggedIn() {
    const isAdmin =
      (typeof isSuperAdminAuthenticated === 'function' && isSuperAdminAuthenticated()) ||
      (typeof isProfileAdminAuthenticated === 'function' && isProfileAdminAuthenticated());
    const authSession = typeof getMobileAuthSession === 'function' ? getMobileAuthSession() : null;
    const isLoggedIn = Boolean(authSession && authSession.phone);
    return { isAdmin, authSession, isLoggedIn };
  }

  function navigateToSection(sectionId, scrollTargetEl) {
    if (typeof window.showSingleSection === 'function') {
      window.showSingleSection(sectionId || 'home');
    } else if (sectionId) {
      const target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (scrollTargetEl) {
      setTimeout(() => {
        try {
          if (document.body.contains(scrollTargetEl)) {
            scrollTargetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            scrollTargetEl.classList.remove('universal-search-pulse-highlight');
            void scrollTargetEl.offsetWidth;
            scrollTargetEl.classList.add('universal-search-pulse-highlight');
            setTimeout(() => {
              scrollTargetEl.classList.remove('universal-search-pulse-highlight');
            }, 3000);
          }
        } catch (e) {}
      }, 180);
    }
  }

  function collectAlumniItems() {
    const list = typeof getStoredAlumni === 'function' ? getStoredAlumni() : [];
    const { isAdmin, authSession, isLoggedIn } = isSessionAdminOrLoggedIn();
    const items = [];
    const batchCounts = {};

    list.forEach((p) => {
      if (!p || !p.fullName) return;
      const yr = p.batchYear ? String(p.batchYear) : '';
      if (yr) batchCounts[yr] = (batchCounts[yr] || 0) + 1;

      const isMine = Boolean(
        authSession && authSession.registered && authSession.alumnusId === p.id
      );
      const showEmail =
        p.email &&
        !String(p.email).toLowerCase().includes('@alumni.') &&
        (isMine || isAdmin || (isLoggedIn && p.emailVisibleToAlumni !== false));
      const showPhone =
        p.phone && (isMine || isAdmin || (isLoggedIn && p.phoneVisibleToAlumni !== false));

      const title = `${p.salutation ? p.salutation + ' ' : ''}${p.fullName}`.trim();
      const subtitleParts = [
        yr ? `${yr} Batch` : '',
        p.degree || '',
        p.currentDesignation || '',
        p.organization || ''
      ].filter(Boolean);

      const cityLoc = [p.city, p.state, p.country].filter(Boolean).join(', ');
      const contrib = Array.isArray(p.contributions) ? p.contributions.join(', ') : '';
      const searchParts = [
        title,
        subtitleParts.join(' '),
        cityLoc,
        p.sector || '',
        p.specialization || '',
        p.rollNo || '',
        p.mentorName || '',
        p.memoriesNote || '',
        contrib,
        showEmail ? p.email : '',
        showPhone ? p.phone : ''
      ];

      items.push({
        id: `alumni-${p.id}`,
        category: 'alumni',
        icon: 'fa-solid fa-user-graduate',
        title,
        matchName: String(p.fullName || '').trim().toLowerCase(),
        badge: yr ? `Batch ${yr}` : 'Alumnus',
        subtitle: subtitleParts.join(' \u2022 ') || cityLoc || 'Alumni Member',
        snippet: [cityLoc, p.specialization, p.memoriesNote, contrib].filter(Boolean).join(' \u2022 '),
        searchText: searchParts.join(' ').toLowerCase(),
        action: () => {
          if (typeof window.openProfileModal === 'function') {
            window.openProfileModal(p.id);
          } else {
            navigateToSection('directory');
          }
        }
      });
    });

    // Batch milestone shortcuts
    Object.keys(batchCounts)
      .sort((a, b) => Number(a) - Number(b))
      .forEach((yr) => {
        const count = batchCounts[yr];
        items.push({
          id: `batch-${yr}`,
          category: 'sections',
          icon: 'fa-solid fa-graduation-cap',
          title: `Batch ${yr} Alumni Directory`,
          badge: `${count} ${count === 1 ? 'Member' : 'Members'}`,
          subtitle: `Filter directory & milestones for ${yr} batch`,
          snippet: `Class of ${yr} batch ${yr} alumni students graduates`,
          searchText: `batch ${yr} class of ${yr} alumni students directory`.toLowerCase(),
          action: () => {
            navigateToSection('directory');
            setTimeout(() => {
              const searchEl = document.getElementById('directory-search');
              if (searchEl) {
                searchEl.value = yr;
                searchEl.dispatchEvent(new Event('input', { bubbles: true }));
              }
            }, 120);
          }
        });
      });

    return items;
  }

  function collectMemoryItems() {
    const raw =
      typeof getStoredMemories === 'function'
        ? getStoredMemories()
        : readJsonStorage(CONFIG.memoriesKey, []);
    const list = Array.isArray(raw) ? raw : [];
    const seenIds = new Set();
    const items = [];

    list.forEach((m) => {
      if (!m) return;
      const key = m.id || m.title;
      if (key) seenIds.add(String(key));
      const title = m.title || 'Campus Memory';
      const batch = m.batchYear || m.authorBatch || '';
      const author = m.authorName || m.sharedBy || '';
      const desc = m.description || m.story || m.caption || '';
      const cat = m.category || 'Memory';
      items.push({
        id: `mem-${m.id || title}`,
        category: 'memories',
        icon: 'fa-solid fa-camera-retro',
        title,
        badge: batch ? `${cat} (${batch})` : cat,
        subtitle: [author ? `Shared by ${author}` : '', m.location || ''].filter(Boolean).join(' \u2022 ') || 'Memories & Photo Vault',
        snippet: desc,
        searchText: [title, cat, batch, author, m.location || '', desc, (m.tags || []).join(' ')].join(' ').toLowerCase(),
        action: () => {
          navigateToSection('memories');
          setTimeout(() => {
            if (typeof window.handleMemoriesSearch === 'function') {
              const inp = document.getElementById('memories-search-input');
              if (inp) inp.value = title;
              window.handleMemoriesSearch(title);
            }
          }, 140);
        }
      });
    });

    // Also inspect rendered memory cards if any weren't in localStorage yet
    document.querySelectorAll('#memories-grid .memory-card').forEach((card, idx) => {
      const cardTitleEl = card.querySelector('.memory-title, h3, h4');
      const cardTitle = cardTitleEl ? cardTitleEl.textContent.trim() : '';
      const memId = card.getAttribute('data-memory-id') || cardTitle;
      if (!cardTitle || seenIds.has(String(memId)) || seenIds.has(cardTitle)) return;
      seenIds.add(cardTitle);
      const cardText = card.textContent.replace(/\s+/g, ' ').trim();
      items.push({
        id: `mem-dom-${idx}`,
        category: 'memories',
        icon: 'fa-solid fa-camera-retro',
        title: cardTitle,
        badge: 'Memory',
        subtitle: 'Memories & Photo Vault',
        snippet: cardText.slice(0, 140),
        searchText: cardText.toLowerCase(),
        action: () => {
          navigateToSection('memories', card);
        }
      });
    });

    return items;
  }

  function collectJobItems() {
    const raw = readJsonStorage(CONFIG.jobsKey, []);
    const list = Array.isArray(raw) ? raw : [];
    const seen = new Set();
    const items = [];

    list.forEach((j) => {
      if (!j || !j.title) return;
      seen.add(j.id || j.title);
      const comments = Array.isArray(j.benefitedComments)
        ? j.benefitedComments.map((c) => `${c.author || ''} ${c.comment || c.text || ''}`).join(' ')
        : '';
      items.push({
        id: `job-${j.id || j.title}`,
        category: 'jobs',
        icon: 'fa-solid fa-briefcase',
        title: j.title,
        badge: j.category || 'Career',
        subtitle: [j.company, j.location, j.experience].filter(Boolean).join(' \u2022 '),
        snippet: [j.qualification, j.description, j.postedBy ? `Posted by ${j.postedBy}` : ''].filter(Boolean).join(' \u2022 '),
        searchText: [
          j.title,
          j.company,
          j.location,
          j.category,
          j.experience,
          j.qualification,
          j.postedBy,
          j.postedBatch,
          j.description,
          j.eventDate,
          comments
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase(),
        action: () => {
          navigateToSection('jobs');
          setTimeout(() => {
            if (window.ALUMNI_JOBS_BOARD && typeof window.ALUMNI_JOBS_BOARD.setSearch === 'function') {
              const inp = document.getElementById('jobs-search-input');
              if (inp) inp.value = j.title;
              window.ALUMNI_JOBS_BOARD.setSearch(j.title);
            }
          }, 140);
        }
      });
    });

    document.querySelectorAll('#jobs-grid .job-card').forEach((card, idx) => {
      const titleEl = card.querySelector('.job-card-title, h3, h4');
      const title = titleEl ? titleEl.textContent.trim() : '';
      const jobId = card.getAttribute('data-job-id') || title;
      if (!title || seen.has(jobId) || seen.has(title)) return;
      seen.add(title);
      const text = card.textContent.replace(/\s+/g, ' ').trim();
      items.push({
        id: `job-dom-${idx}`,
        category: 'jobs',
        icon: 'fa-solid fa-briefcase',
        title,
        badge: 'Job Opening',
        subtitle: 'Jobs & Careers Hub',
        snippet: text.slice(0, 140),
        searchText: text.toLowerCase(),
        action: () => navigateToSection('jobs', card)
      });
    });

    return items;
  }

  function collectDiscussionItems() {
    const raw = typeof getStoredFeedbacks === 'function' ? getStoredFeedbacks() : [];
    const list = Array.isArray(raw) ? raw : [];
    const items = [];

    list.forEach((fb) => {
      if (!fb) return;
      const author = fb.name || fb.authorName || 'Alumni Member';
      const topic = fb.title || fb.topic || fb.category || 'Community Discussion';
      const body = fb.message || fb.quote || fb.comment || '';
      const repliesText = Array.isArray(fb.replies)
        ? fb.replies.map((r) => `${r.author || r.name || ''} ${r.message || r.text || ''}`).join(' ')
        : '';

      items.push({
        id: `disc-${fb.id || author}`,
        category: 'discussions',
        icon: 'fa-solid fa-comments',
        title: `${topic} \u2014 ${author}`,
        badge: fb.category || 'Discussion',
        subtitle: [fb.batchYear ? `${fb.batchYear} Batch` : '', fb.degree || ''].filter(Boolean).join(' \u2022 ') || 'Community Discussion & Reviews',
        snippet: body,
        searchText: [topic, author, fb.batchYear || '', fb.degree || '', fb.category || '', body, repliesText]
          .join(' ')
          .toLowerCase(),
        action: () => {
          if (typeof window.openCommunityDiscussionsFeed === 'function') {
            window.openCommunityDiscussionsFeed();
          } else {
            navigateToSection('feedback-section');
          }
          setTimeout(() => {
            const safeId = fb.id ? String(fb.id).replace(/[^a-zA-Z0-9_-]/g, '') : '';
            const card =
              (safeId && document.querySelector(`[data-feedback-id="${safeId}"], #feedback-${safeId}, #feedback-card-${safeId}`)) ||
              document.getElementById('community-discussions-feed') ||
              document.getElementById('feedback-section');
            if (card) navigateToSection('feedback-section', card);
          }, 160);
        }
      });
    });

    return items;
  }

  function collectChatItems() {
    const items = [];
    const channelTitles = {};

    document.querySelectorAll('.chat-channel-item').forEach((el) => {
      const roomId = el.getAttribute('data-channel-id');
      const titleEl = el.querySelector('.channel-title');
      const snippetEl = el.querySelector('.channel-snippet');
      const title = titleEl ? titleEl.textContent.trim() : roomId || 'Chat Room';
      const desc = snippetEl ? snippetEl.textContent.trim() : 'Conference & Alumni Chat Channel';
      if (roomId) channelTitles[roomId] = title;

      items.push({
        id: `chat-room-${roomId || title}`,
        category: 'chat',
        icon: 'fa-solid fa-hashtag',
        title,
        badge: 'Chat Channel',
        subtitle: 'Conference & Alumni Chat Hall',
        snippet: desc,
        searchText: `${title} ${desc} conference chat channel hall room call video audio`.toLowerCase(),
        action: () => {
          navigateToSection('conference-chat');
          if (roomId && typeof window.switchChatChannel === 'function') {
            setTimeout(() => window.switchChatChannel(roomId), 150);
          }
        }
      });
    });

    const msgStore = readJsonStorage(CONFIG.messagesKey, {});
    if (msgStore && typeof msgStore === 'object') {
      Object.keys(msgStore).forEach((roomId) => {
        const msgs = Array.isArray(msgStore[roomId]) ? msgStore[roomId] : [];
        const roomLabel = channelTitles[roomId] || roomId;
        msgs.forEach((m, idx) => {
          if (!m || !m.text) return;
          const sender = m.senderName || m.sender || 'Member';
          items.push({
            id: `chat-msg-${roomId}-${m.id || idx}`,
            category: 'chat',
            icon: 'fa-solid fa-message',
            title: `${sender} in ${roomLabel}`,
            badge: 'Chat Message',
            subtitle: 'Conference & Chat Message',
            snippet: m.text,
            searchText: `${sender} ${roomLabel} ${m.text}`.toLowerCase(),
            action: () => {
              navigateToSection('conference-chat');
              if (typeof window.switchChatChannel === 'function') {
                setTimeout(() => window.switchChatChannel(roomId), 150);
              }
            }
          });
        });
      });
    }

    return items;
  }

  function buildDomSectionIndex() {
    const now = Date.now();
    if (cachedDomIndex && now - cachedDomTime < 15000) {
      return cachedDomIndex;
    }

    const items = [];
    const seenKeys = new Set();

    // 1. Navigation Tabs & Quick Features
    document.querySelectorAll('#nav-links .swiggy-tab:not(.swiggy-tab-menu)').forEach((tab, idx) => {
      const label = (tab.querySelector('.tab-text') || tab).textContent.replace(/\s+/g, ' ').trim();
      const titleAttr = tab.getAttribute('title') || '';
      const secId = tab.getAttribute('data-section') || (tab.getAttribute('href') || '').replace('#', '');
      if (!label) return;
      const key = `nav-${secId || label}`;
      seenKeys.add(key);

      items.push({
        id: `sec-nav-${idx}`,
        category: 'sections',
        icon: 'fa-solid fa-compass',
        title: label,
        badge: 'Section',
        subtitle: titleAttr || `Jump to ${label}`,
        snippet: `${label} ${titleAttr}`,
        searchText: `${label} ${titleAttr} ${secId}`.toLowerCase(),
        action: () => {
          tab.click();
        }
      });
    });

    // 2. Super Admin Settings / Install App / Register / Auth quick actions
    items.push({
      id: 'quick-register',
      category: 'sections',
      icon: 'fa-solid fa-user-plus',
      title: 'Alumni Registration & Join Form',
      badge: 'Quick Action',
      subtitle: 'Register or complete alumni membership details',
      snippet: 'Join network submit registration form phone OTP profile',
      searchText: 'register join alumni form sign up signup membership profile submit'.toLowerCase(),
      action: () => navigateToSection('register-section')
    });

    if (CONFIG.code === 'AUPA' && window.AUPA_RESEARCH_SUPPORT_HUB) {
      [
        {
          tab: 'csr-stipend',
          title: 'Ph.D. CSR Stipends & Research Scholar Support',
          kw: 'research support hub csr stipend phd scholarship fellowship grant pledge'
        },
        {
          tab: 'facilities',
          title: 'Shared Research Labs & Equipment Access',
          kw: 'shared labs facilities xrd raman ftir sem uv vis spectroscopy instruments testing'
        },
        {
          tab: 'lectures',
          title: 'DFT & Physics Lecture Series',
          kw: 'dft lectures computational physics density functional theory videos seminar'
        },
        {
          tab: 'csir-net',
          title: 'CSIR-NET & GATE Physics Preparation Hub',
          kw: 'csir net gate physics preparation coaching mock test exam syllabus pyq'
        }
      ].forEach((rh) => {
        items.push({
          id: `rh-${rh.tab}`,
          category: 'sections',
          icon: 'fa-solid fa-microscope',
          title: rh.title,
          badge: 'Research & Support',
          subtitle: 'Research & Scholar Support Hub',
          snippet: rh.kw,
          searchText: `${rh.title} ${rh.kw}`.toLowerCase(),
          action: () => {
            navigateToSection('research-hub');
            if (window.AUPA_RESEARCH_SUPPORT_HUB && typeof window.AUPA_RESEARCH_SUPPORT_HUB.setTab === 'function') {
              setTimeout(() => window.AUPA_RESEARCH_SUPPORT_HUB.setTab(rh.tab), 120);
            }
          }
        });
      });
    }

    // 3. Scan all major sections & content blocks in the DOM (even collapsed/hidden sections!)
    const sectionRoots = document.querySelectorAll('header.hero-section, section[id], footer');
    sectionRoots.forEach((sec, sIdx) => {
      const secId = sec.id || 'home';
      if (secId === 'memories' || secId === 'jobs' || secId === 'directory') {
        // Directory/Memories/Jobs individual records are already indexed dynamically above;
        // still index their section headings and toolbars.
      }
      const secHeadingEl = sec.querySelector('.section-title, h1, h2');
      const secTitle = secHeadingEl
        ? secHeadingEl.textContent.replace(/\s+/g, ' ').trim()
        : secId.replace(/-/g, ' ');

      const blockNodes = sec.querySelectorAll(
        'h1, h2, h3, h4, .tile-flip-card, .library-card, .mentor-card, .batch-card, .decade-card, .donate-card, .voting-agenda-item, .agenda-point-card, .feature-card, .info-card, .stat-card, .patron-quote-card, .upi-card, li, p'
      );

      blockNodes.forEach((node, nIdx) => {
        // Skip modal internals or dynamic feed containers already covered
        if (
          node.closest('.modal-backdrop, .universal-search-wrapper, #alumni-grid, #memories-grid, #jobs-grid, #feedback-list, #chat-channels-list, #chat-messages-area')
        ) {
          return;
        }
        const rawText = node.textContent.replace(/\s+/g, ' ').trim();
        if (!rawText || rawText.length < 4) return;

        // Avoid tiny repetitive labels or duplicates
        const dedupKey = `${secId}::${rawText.slice(0, 75).toLowerCase()}`;
        if (seenKeys.has(dedupKey)) return;
        seenKeys.add(dedupKey);

        const headingInside = node.matches('h1,h2,h3,h4')
          ? node
          : node.querySelector('h1,h2,h3,h4,strong');
        let itemTitle = headingInside
          ? headingInside.textContent.replace(/\s+/g, ' ').trim()
          : rawText.slice(0, 68);
        if (itemTitle.length > 72) itemTitle = itemTitle.slice(0, 69) + '...';

        items.push({
          id: `dom-${sIdx}-${nIdx}`,
          category: 'sections',
          icon: sec.tagName === 'FOOTER' ? 'fa-solid fa-circle-info' : 'fa-solid fa-file-lines',
          title: itemTitle,
          badge: secTitle.length > 26 ? secTitle.slice(0, 24) + '...' : secTitle,
          subtitle: `Inside ${secTitle}`,
          snippet: rawText.slice(0, 160),
          searchText: `${secTitle} ${rawText}`.toLowerCase(),
          action: () => {
            if (secId === 'feedback-section' && typeof window.openCommunityDiscussionsFeed === 'function') {
              window.openCommunityDiscussionsFeed();
            } else {
              navigateToSection(secId, node);
            }
          }
        });
      });
    });

    cachedDomIndex = items;
    cachedDomTime = now;
    return items;
  }

  function buildFullCorpus() {
    return [
      ...collectAlumniItems(),
      ...collectMemoryItems(),
      ...collectJobItems(),
      ...collectDiscussionItems(),
      ...collectChatItems(),
      ...buildDomSectionIndex()
    ];
  }

  function scoreItem(item, queryLower, terms) {
    const hay = item.searchText;
    for (let i = 0; i < terms.length; i++) {
      if (!hay.includes(terms[i])) return 0;
    }

    const titleLower = (item.title || '').toLowerCase();
    const matchName = item.matchName || titleLower;
    const subLower = (item.subtitle || '').toLowerCase();
    let score = 10;

    if (titleLower === queryLower || matchName === queryLower) score += 120;
    else if (titleLower.startsWith(queryLower) || matchName.startsWith(queryLower)) score += 85;
    else if (titleLower.includes(queryLower)) score += 60;

    terms.forEach((t) => {
      if (titleLower.includes(t)) score += 30;
      if (subLower.includes(t)) score += 15;
    });

    // Prefer rich structured records over generic paragraph/heading snippets
    if (item.category === 'alumni') score += 35;
    else if (item.category === 'jobs' || item.category === 'memories' || item.category === 'discussions') score += 18;
    else if (item.category === 'chat') score += 12;

    return score;
  }

  function searchPortal(rawQuery, categoryFilter) {
    const query = String(rawQuery || '').trim();
    const cat = categoryFilter || activeCategory || 'all';
    const corpus = buildFullCorpus();

    if (!query) {
      // Quick overview mode: show primary navigation sections + highlights
      const quickSections = corpus.filter((it) => it.category === 'sections').slice(0, 10);
      const counts = { all: corpus.length };
      corpus.forEach((it) => {
        counts[it.category] = (counts[it.category] || 0) + 1;
      });
      return {
        query: '',
        terms: [],
        counts,
        results: cat === 'all' ? quickSections : corpus.filter((it) => it.category === cat).slice(0, 14)
      };
    }

    const queryLower = query.toLowerCase();
    const terms = queryLower.split(/\s+/).filter(Boolean);

    const scored = [];
    const counts = { all: 0 };

    corpus.forEach((item) => {
      const s = scoreItem(item, queryLower, terms);
      if (s > 0) {
        counts.all += 1;
        counts[item.category] = (counts[item.category] || 0) + 1;
        if (cat === 'all' || item.category === cat) {
          scored.push({ item, score: s });
        }
      }
    });

    scored.sort((a, b) => b.score - a.score);

    return {
      query,
      terms,
      counts,
      results: scored.slice(0, 45).map((entry) => entry.item)
    };
  }

  function positionDropdown() {
    const box = document.getElementById('universal-search-box');
    const dropdown = document.getElementById('universal-search-dropdown');
    if (!box || !dropdown || dropdown.classList.contains('hidden')) return;

    const rect = box.getBoundingClientRect();
    const vw = window.innerWidth;
    const isMobile = vw <= 768;

    if (isMobile) {
      dropdown.style.left = '8px';
      dropdown.style.width = `${vw - 16}px`;
      dropdown.style.top = `${Math.min(window.innerHeight - 120, Math.round(rect.bottom + 6))}px`;
    } else {
      const desiredWidth = Math.min(560, vw - 24);
      let left = Math.round(rect.left);
      if (left + desiredWidth > vw - 12) {
        left = Math.max(12, vw - desiredWidth - 12);
      }
      dropdown.style.left = `${left}px`;
      dropdown.style.width = `${desiredWidth}px`;
      dropdown.style.top = `${Math.round(rect.bottom + 8)}px`;
    }
  }

  function renderResults(payload) {
    const filtersEl = document.getElementById('universal-search-filters');
    const resultsEl = document.getElementById('universal-search-results');
    const footerEl = document.getElementById('universal-search-footer');
    if (!filtersEl || !resultsEl || !footerEl) return;

    const { query, terms, counts, results } = payload;
    currentMatches = results;
    if (activeIndex >= results.length) activeIndex = results.length ? 0 : -1;

    // 1. Category Filter Chips
    const chipKeys = ['all', 'alumni', 'memories', 'jobs', 'discussions', 'chat', 'sections'];
    filtersEl.innerHTML = chipKeys
      .filter((k) => k === 'all' || (counts[k] || 0) > 0)
      .map((k) => {
        const meta = CATEGORY_META[k];
        const countVal = counts[k] || 0;
        return `
          <button type="button" class="universal-filter-chip ${activeCategory === k ? 'active' : ''}" data-filter-cat="${k}">
            <i class="${meta.icon}"></i>
            <span>${meta.label}</span>
            <span class="universal-filter-count">${countVal}</span>
          </button>
        `;
      })
      .join('');

    // 2. Results List
    if (!results.length) {
      resultsEl.innerHTML = `
        <div class="universal-search-empty">
          <i class="fa-solid fa-magnifying-glass"></i>
          <div>No results matched "<strong>${escapeHtml(query)}</strong>"${activeCategory !== 'all' ? ` in ${CATEGORY_META[activeCategory].label}` : ''}.</div>
          <div style="font-size: 0.76rem; margin-top: 0.3rem; color: #94a3b8;">Try a name, batch year, city, company, research topic, memory, or section.</div>
        </div>
      `;
    } else {
      const headerLabel = query
        ? `${results.length} ${results.length === 1 ? 'Match' : 'Matches'}${activeCategory === 'all' ? ' Across Portal' : ` in ${CATEGORY_META[activeCategory].label}`}`
        : `Quick Portal Jump & Live Index`;

      resultsEl.innerHTML =
        `<div class="universal-search-group-header"><span>${headerLabel}</span><span>${query ? 'Click to open' : `${counts.all} indexed items`}</span></div>` +
        results
          .map((item, idx) => {
            const meta = CATEGORY_META[item.category] || CATEGORY_META.sections;
            return `
              <button type="button" class="universal-search-item ${idx === activeIndex ? 'is-active' : ''}" data-result-idx="${idx}" role="option" aria-selected="${idx === activeIndex ? 'true' : 'false'}">
                <div class="universal-search-item-icon ${meta.css || 'cat-sections'}">
                  <i class="${item.icon}"></i>
                </div>
                <div class="universal-search-item-body">
                  <div class="universal-search-item-top">
                    <span class="universal-search-item-title">${highlightTerms(item.title, terms)}</span>
                    <span class="universal-search-item-badge">${escapeHtml(item.badge)}</span>
                  </div>
                  ${item.subtitle ? `<div class="universal-search-item-sub">${highlightTerms(item.subtitle, terms)}</div>` : ''}
                  ${item.snippet ? `<div class="universal-search-item-snippet">${highlightTerms(item.snippet, terms)}</div>` : ''}
                </div>
              </button>
            `;
          })
          .join('');
    }

    // 3. Footer
    footerEl.innerHTML = `
      <span><i class="fa-solid fa-bolt" style="color: #f59e0b;"></i> Searches Alumni, Memories, Jobs, Chat &amp; All Page Content</span>
      <span>${query ? `${counts.all || 0} total found` : 'Press / anytime'}</span>
    `;

    positionDropdown();
  }

  function openDropdown() {
    const wrapper = document.getElementById('universal-search-wrapper');
    const dropdown = document.getElementById('universal-search-dropdown');
    const input = document.getElementById('universal-search-input');
    if (!wrapper || !dropdown || !input) return;

    wrapper.classList.add('is-open');
    dropdown.classList.remove('hidden');
    const payload = searchPortal(input.value, activeCategory);
    renderResults(payload);
  }

  function closeDropdown() {
    const wrapper = document.getElementById('universal-search-wrapper');
    const dropdown = document.getElementById('universal-search-dropdown');
    if (wrapper) wrapper.classList.remove('is-open');
    if (dropdown) dropdown.classList.add('hidden');
    activeIndex = -1;
  }

  function activateResult(idx) {
    const item = currentMatches[idx];
    if (!item) return;
    closeDropdown();
    const input = document.getElementById('universal-search-input');
    if (input) input.blur();
    if (typeof item.action === 'function') {
      item.action();
    }
  }

  function initMarqueeText() {
    const track = document.getElementById('universal-search-marquee-track');
    if (!track) return;
    const text = CONFIG.marqueeText;
    // Duplicate seamlessly so CSS translateX(-50%) loops with zero jump
    track.innerHTML = `
      <span class="universal-search-marquee-item">${escapeHtml(text)}</span>
      <span class="universal-search-marquee-item">${escapeHtml(text)}</span>
    `;
  }

  function syncHasValueState() {
    const wrapper = document.getElementById('universal-search-wrapper');
    const input = document.getElementById('universal-search-input');
    const clearBtn = document.getElementById('universal-search-clear');
    if (!wrapper || !input) return;
    const hasVal = input.value.length > 0;
    wrapper.classList.toggle('has-value', hasVal);
    if (clearBtn) clearBtn.classList.toggle('hidden', !hasVal);
  }

  let activeRecognition = null;
  let isVoiceListening = false;

  function setVoiceListeningState(listening) {
    isVoiceListening = listening;
    const micBtn = document.getElementById('universal-search-mic');
    const box = document.getElementById('universal-search-box');
    if (micBtn) {
      micBtn.classList.toggle('is-listening', listening);
      micBtn.setAttribute('aria-pressed', listening ? 'true' : 'false');
      micBtn.title = listening ? 'Listening... Click to stop voice search' : 'Voice Search (Speak to search)';
      const icon = micBtn.querySelector('i');
      if (icon) {
        icon.className = listening ? 'fa-solid fa-microphone-lines' : 'fa-solid fa-microphone';
      }
    }
    if (box) box.classList.toggle('is-voice-listening', listening);
  }

  function stopVoiceSearch() {
    if (activeRecognition) {
      try {
        activeRecognition.stop();
      } catch (e) {}
      activeRecognition = null;
    }
    setVoiceListeningState(false);
  }

  function startVoiceSearch() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const input = document.getElementById('universal-search-input');
    if (!SpeechRec) {
      if (typeof window.showAppToast === 'function') {
        window.showAppToast('Voice search is not supported in this browser. Please type to search.');
      }
      if (input) input.focus();
      return false;
    }

    if (isVoiceListening) {
      stopVoiceSearch();
      return true;
    }

    try {
      const rec = new SpeechRec();
      activeRecognition = rec;
      rec.lang = 'en-IN';
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      setVoiceListeningState(true);

      if (typeof window.showAppToast === 'function') {
        window.showAppToast('Listening... Speak what you want to search');
      }

      rec.onresult = function (event) {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        transcript = transcript.trim();
        if (input && transcript) {
          input.value = transcript;
          syncHasValueState();
          activeIndex = 0;
          openDropdown();
        }
      };

      rec.onerror = function (ev) {
        stopVoiceSearch();
        if (ev && ev.error === 'not-allowed' && typeof window.showAppToast === 'function') {
          window.showAppToast('Microphone access blocked. Allow mic permission to use voice search.');
        }
      };

      rec.onend = function () {
        activeRecognition = null;
        setVoiceListeningState(false);
        if (input && input.value.trim()) {
          openDropdown();
          input.focus();
        }
      };

      rec.start();
      return true;
    } catch (e) {
      stopVoiceSearch();
      return false;
    }
  }

  function initUniversalSearch() {
    const wrapper = document.getElementById('universal-search-wrapper');
    const box = document.getElementById('universal-search-box');
    const input = document.getElementById('universal-search-input');
    const clearBtn = document.getElementById('universal-search-clear');
    const micBtn = document.getElementById('universal-search-mic');
    const filtersEl = document.getElementById('universal-search-filters');
    const resultsEl = document.getElementById('universal-search-results');
    if (!wrapper || !box || !input) return;

    initMarqueeText();
    syncHasValueState();

    box.addEventListener('click', (e) => {
      if (e.target.closest('#universal-search-clear') || e.target.closest('#universal-search-mic')) return;
      input.focus();
    });

    if (micBtn) {
      micBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        startVoiceSearch();
      });
    }

    input.addEventListener('focus', () => {
      openDropdown();
    });

    input.addEventListener('input', () => {
      syncHasValueState();
      activeIndex = 0;
      if (document.getElementById('universal-search-dropdown').classList.contains('hidden')) {
        openDropdown();
      } else {
        renderResults(searchPortal(input.value, activeCategory));
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentMatches.length) {
          activeIndex = (activeIndex + 1) % currentMatches.length;
          renderResults(searchPortal(input.value, activeCategory));
          const activeEl = resultsEl && resultsEl.querySelector('.universal-search-item.is-active');
          if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentMatches.length) {
          activeIndex = activeIndex <= 0 ? currentMatches.length - 1 : activeIndex - 1;
          renderResults(searchPortal(input.value, activeCategory));
          const activeEl = resultsEl && resultsEl.querySelector('.universal-search-item.is-active');
          if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
        }
      } else if (e.key === 'Enter') {
        if (currentMatches.length) {
          e.preventDefault();
          activateResult(activeIndex >= 0 ? activeIndex : 0);
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeDropdown();
        input.blur();
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        input.value = '';
        activeCategory = 'all';
        syncHasValueState();
        openDropdown();
        input.focus();
      });
    }

    if (filtersEl) {
      filtersEl.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-filter-cat]');
        if (!chip) return;
        activeCategory = chip.getAttribute('data-filter-cat') || 'all';
        activeIndex = 0;
        renderResults(searchPortal(input.value, activeCategory));
        input.focus();
      });
    }

    if (resultsEl) {
      resultsEl.addEventListener('click', (e) => {
        const row = e.target.closest('[data-result-idx]');
        if (!row) return;
        const idx = Number(row.getAttribute('data-result-idx'));
        activateResult(idx);
      });
    }

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!wrapper.contains(e.target)) {
        closeDropdown();
      }
    });

    // Reposition cleanly on resize/scroll
    window.addEventListener('resize', positionDropdown);
    window.addEventListener('scroll', positionDropdown, { passive: true });

    // Global '/' shortcut when user is not typing inside another field
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (document.activeElement && document.activeElement.tagName || '').toUpperCase();
        const isEditable =
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          (document.activeElement && document.activeElement.isContentEditable);
        if (!isEditable) {
          e.preventDefault();
          input.focus();
        }
      }
    });
  }

  window.UNIVERSAL_SEARCH = {
    search: function (q, cat) {
      return searchPortal(q, cat || 'all');
    },
    open: function (q) {
      const input = document.getElementById('universal-search-input');
      if (input && typeof q === 'string') {
        input.value = q;
        syncHasValueState();
      }
      openDropdown();
    },
    close: closeDropdown,
    refresh: function () {
      cachedDomIndex = null;
      cachedDomTime = 0;
    },
    getConfig: function () {
      return CONFIG;
    },
    startVoiceSearch: startVoiceSearch,
    stopVoiceSearch: stopVoiceSearch
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUniversalSearch);
  } else {
    initUniversalSearch();
  }
})();
