/**
 * ==============================================================================
 * ALUMNI JOBS & CAREER OPPORTUNITIES ENGINE
 * Universal Module for: AUPA, Aditanar (ACAS), KHSS, and NITT Alumni Portals
 * Features:
 *   1. Self-Service Job / Walk-In / Referral Flyer Upload (Multi-photo + Details)
 *   2. Benefited Alumni Comments, Outcomes & Helpful Reactions on Every Post
 *   3. Project-Specific Seeding (AUPA receives the 2 attached flyers; other portals start clean)
 *   4. Direct Deep-Link (#jobs & #jobs?id=...) & 1-Click WhatsApp Group Sharing
 *   5. Live Two-Way Google Sheets & Google Drive Sync (Job_Opportunities + Community_Files)
 * ==============================================================================
 */

(function () {
  'use strict';

  function detectProjectConfig() {
    const title = (document.title || "").toLowerCase();
    const href = (window.location.href || "").toLowerCase();

    if (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" || title.includes("aditanar") || href.includes("aditanar") || href.includes("acas")) {
      return {
        code: "ACAS",
        name: "Aditanar College of Arts & Science (ACAS) Alumni",
        shortName: "Aditanar / ACAS Alumni",
        portalUrl: "https://aditanar-alumni.pages.dev",
        storageKey: "acas_jobs_board_v1",
        benefitedKey: "acas_jobs_benefited_v1",
        deletedKey: "acas_deleted_jobs_v1",
        syncSystem: () => (typeof ACAS_LIVE_SYNC_SYSTEM !== "undefined" ? ACAS_LIVE_SYNC_SYSTEM : null),
        defaultWebhook: () => (typeof window.ACAS_APPS_SCRIPT_WEBAPP_URL === "string" ? window.ACAS_APPS_SCRIPT_WEBAPP_URL : "")
      };
    }

    if (typeof RECMME_LIVE_SYNC_SYSTEM !== "undefined" || title.includes("nit") || title.includes("rec") || href.includes("nitt") || href.includes("recmme")) {
      return {
        code: "NITT",
        name: "REC / NIT Tiruchirappalli MME Alumni",
        shortName: "REC / NIT-T MME Alumni",
        portalUrl: "https://nitt-alumni.pages.dev",
        storageKey: "recmme_jobs_board_v1",
        benefitedKey: "recmme_jobs_benefited_v1",
        deletedKey: "recmme_deleted_jobs_v1",
        syncSystem: () => (typeof RECMME_LIVE_SYNC_SYSTEM !== "undefined" ? RECMME_LIVE_SYNC_SYSTEM : null),
        defaultWebhook: () => (typeof window.RECMME_APPS_SCRIPT_WEBAPP_URL === "string" ? window.RECMME_APPS_SCRIPT_WEBAPP_URL : "")
      };
    }

    if (typeof KHSS_LIVE_SYNC_SYSTEM !== "undefined" || title.includes("kamlavati") || title.includes("khss") || href.includes("khss") || href.includes("sahupuram")) {
      return {
        code: "KHSS",
        name: "Kamlavati Higher Secondary School (KHSS) Alumni",
        shortName: "KHSS Sahupuram Alumni",
        portalUrl: "https://khss-alumni.pages.dev",
        storageKey: "khss_jobs_board_v1",
        benefitedKey: "khss_jobs_benefited_v1",
        deletedKey: "khss_deleted_jobs_v1",
        syncSystem: () => (typeof KHSS_LIVE_SYNC_SYSTEM !== "undefined" ? KHSS_LIVE_SYNC_SYSTEM : null),
        defaultWebhook: () => (typeof window.KHSS_APPS_SCRIPT_WEBAPP_URL === "string" ? window.KHSS_APPS_SCRIPT_WEBAPP_URL : (typeof window.KHSSE_APPS_SCRIPT_WEBAPP_URL === "string" ? window.KHSSE_APPS_SCRIPT_WEBAPP_URL : ""))
      };
    }

    return {
      code: "AUPA",
      name: "AUPA Alumni Network (Dept. of Physics, CEG Anna University)",
      shortName: "AUPA CEG Physics Alumni",
      portalUrl: "https://aupa-alumni.pages.dev",
      storageKey: "aupa_jobs_board_v1",
      benefitedKey: "aupa_jobs_benefited_v1",
      deletedKey: "aupa_deleted_jobs_v1",
      syncSystem: () => (typeof AUPA_LIVE_SYNC_SYSTEM !== "undefined" ? AUPA_LIVE_SYNC_SYSTEM : null),
      defaultWebhook: () => (typeof window.AUPA_APPS_SCRIPT_WEBAPP_URL === "string" ? window.AUPA_APPS_SCRIPT_WEBAPP_URL : "")
    };
  }

  const CONFIG = detectProjectConfig();

  // Project-Specific Curated Jobs, Careers & (for KHSS) 10th/12th Higher Studies Guides
  const PROJECT_SEEDS = {
    AUPA: [
      {
        id: "JOB-AUPA-001",
        title: "Senior Manager / Manager - Metallurgist, Materials, Coatings and Alloys",
        company: "Ace Micromatic Group (via LeadershipCapital)",
        category: "full-time",
        location: "Bengaluru / Foundry Unit, Karnataka, India",
        experience: "10 to 15 years",
        qualification: "B.E. / B.Tech in Metallurgical Engineering or Materials Science",
        eventDate: "",
        contact: "Vinaya S M (Client Partner) • +91 8867065366 • vinaya@leadershipcapital.in",
        applyUrl: "https://www.leadershipcapital.in",
        description: "Ace Micromatic Group is India's largest machine tool conglomerate manufacturing CNC machines, metal-cutting equipment, and smart manufacturing solutions (47 years, 400+ products, 100,000+ installations globally, 3000+ Cr revenue, 4000+ employees). Key skills: machine tool design, ferrous foundry (high-integrity grey iron FG 260/300, Class 35/40 & ductile iron castings), heat treatment specification, root cause failure analysis, and strong cross-functional collaboration across foundry, R&D and suppliers.",
        imageUrl: "job-ace-micromatic-metallurgist.jpg",
        images: ["job-ace-micromatic-metallurgist.jpg"],
        postedBy: "AUPA Career Desk",
        postedBatch: "CEG Physics & Materials Alumni",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 13:15:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-AUPA-002",
        title: "Walk-In Interview — Production, Assembly, Welding, Design, Purchase, QC & DET/GET (13 Roles)",
        company: "HLE Glascoat Ltd.",
        category: "walk-in",
        location: "H-106, Phase-IV, GIDC, Vitthal Udyognagar, Anand, Gujarat",
        experience: "Freshers (Passed out 2026) to 18 years",
        qualification: "Diploma / B.E. Mechanical, MSW / MHRM",
        eventDate: "6th December 2026 (Sunday) • 9:30 AM to 3:00 PM",
        contact: "Prasiddhi Gambhir / Yagnesh Bhatt • recruitment@hleglascoat.com",
        applyUrl: "mailto:recruitment@hleglascoat.com",
        description: "Walk-In Interview at HLE Glascoat Anand plant (leading global manufacturer of Process Equipment, Filtration & Drying Equipment, and Glass Lined Equipment for chemical & pharma industries). Roles: Production Supervisor/Engineer (2-5 yrs), Production Engineer Assembly (2-5 yrs), Engineer/Sr. Engineer Production GMP (8-10 yrs), Robotics Welding Engineer (3-5 yrs), HR-IR & Admin On Contract (0-2 yrs), Design Engineer Solid Works (2-5 yrs), DET/GET (Freshers 2026), Deputy Manager/Manager Assembly (12-18 yrs), Purchase-Subcontracting (Diploma 18 / BE 13 yrs), Purchase-Sourcing (10-15 yrs), MED Engineer (1-3 yrs), Quality Control Engineer (2 openings, 2-5 yrs), Production-Glasslining (2-5 yrs). Please carry your resume and salary documents.",
        imageUrl: "job-hle-glascoat-walkin.jpg",
        images: ["job-hle-glascoat-walkin.jpg"],
        postedBy: "AUPA Career Desk",
        postedBatch: "CEG Physics & Materials Alumni",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 13:15:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-AUPA-003",
        title: "Scientist 'B' & Scientific Officer — Physics, Materials Science & Nuclear R&D (DRDO / BARC / IGCAR)",
        company: "DRDO RAC & DAE (BARC / IGCAR Kalpakkam)",
        category: "academic",
        location: "Kalpakkam / Chennai / Hyderabad / Bengaluru / Pan-India",
        experience: "Freshers & Postgraduates",
        qualification: "M.Sc Physics / Materials Science / Applied Physics / Ph.D",
        eventDate: "Check official recruitment cycles (GATE / OCES / DGFS)",
        contact: "Official Recruitment Portals: rac.gov.in • barconlineexam.com",
        applyUrl: "https://rac.gov.in",
        description: "National research laboratory career opportunities for CEG Physics & Materials Science postgraduates and doctoral scholars through DRDO Scientist 'B' (RAC), BARC OCES/DGFS Scientific Officer, and IGCAR Kalpakkam fellowships. Alumni in DAE & DRDO can post referrals, exam tips, and interview experiences in the comments below.",
        imageUrl: "",
        images: [],
        postedBy: "AUPA Career Desk",
        postedBatch: "CEG Physics Alumni",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-AUPA-004",
        title: "Semiconductor Process, Photonics, Quantum Tech & Materials R&D Careers",
        company: "Deep-Tech & Semiconductor Industry Track",
        category: "full-time",
        location: "Chennai / Bengaluru / Hyderabad / Global",
        experience: "0 to 10 years",
        qualification: "M.Sc Physics / Materials Science / Laser & Electro-Optical / Ph.D",
        eventDate: "",
        contact: "Connect with AUPA Industry Mentors or upload specific openings above",
        applyUrl: "https://www.ism.gov.in",
        description: "Growing demand for Physics & Materials Science graduates in Semiconductor Fab/Characterization (thin films, CVD/PVD, XRD/SEM), Photonics & Fiber Optics, Battery Materials, and Scientific Computing. Alumni working in semiconductor, R&D, and Medical Physics (AERB RSO) are invited to post openings and refer juniors.",
        imageUrl: "",
        images: [],
        postedBy: "AUPA Career Desk",
        postedBatch: "CEG Physics Alumni",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-AUPA-005",
        title: "CSIR-UGC NET / JRF, INSPIRE & International Postdoctoral Fellowships (Physics)",
        company: "CSIR / DST / Max Planck / Global Universities",
        category: "internship",
        location: "India & Global Research Institutes",
        experience: "Final Year M.Sc / Ph.D Scholars",
        qualification: "M.Sc Physics / Materials Science / Ph.D",
        eventDate: "",
        contact: "Official Fellowship Portal: csirnet.nta.ac.in • online-inspire.gov.in",
        applyUrl: "https://csirnet.nta.ac.in",
        description: "Key fellowship pathways for CEG Physics students and Ph.D graduates: CSIR-JRF, DST-INSPIRE Ph.D/Faculty Fellowships, and postdoctoral research positions in Condensed Matter, Superconductivity, Nanomaterials, and Medical Physics.",
        imageUrl: "",
        images: [],
        postedBy: "AUPA Career Desk",
        postedBatch: "CEG Physics Alumni",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      }
    ],
    ACAS: [
      {
        id: "JOB-ACAS-001",
        title: "Software Developer, Data Analyst & Cloud Engineer Opportunities (Freshers & Experienced)",
        company: "IT & Software Services / Product Teams",
        category: "full-time",
        location: "Chennai / Coimbatore / Madurai / Bengaluru / Hybrid",
        experience: "0 to 6 years",
        qualification: "B.Sc Computer Science / Mathematics / Physics / BCA / MCA",
        eventDate: "",
        contact: "ACAS Alumni in IT are invited to upload company referral flyers above",
        applyUrl: "https://www.ncs.gov.in",
        description: "Career track for Aditanar College Computer Science, Mathematics, and Science graduates across Full-Stack Development (Java, Python, JS), QA Testing, Cloud Support, and Data Analytics. Alumni working in IT companies can post referral openings and interview prep comments here.",
        imageUrl: "",
        images: [],
        postedBy: "ACAS Career Desk",
        postedBatch: "Aditanar Alumni Network",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-ACAS-002",
        title: "Banking (IBPS / SBI), Finance, Audit & Corporate Accounting Careers",
        company: "Public & Private Sector Banks / CA & Finance Firms",
        category: "full-time",
        location: "Thoothukudi / Tirunelveli / Chennai / Pan-India",
        experience: "Freshers & Experienced",
        qualification: "B.Com / M.Com / B.A. Economics / BBA / MBA",
        eventDate: "",
        contact: "Official Banking Portal: ibps.in • sbi.co.in/careers",
        applyUrl: "https://www.ibps.in",
        description: "Opportunities for ACAS Commerce & Economics alumni in IBPS PO/Clerk, SBI, RBI, Tally/GST Accounting, Financial Audit, and Insurance sectors. Share walk-in drives, bank exam tips, or private finance openings using Post Job / Flyer.",
        imageUrl: "",
        images: [],
        postedBy: "ACAS Career Desk",
        postedBatch: "Aditanar Alumni Network",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-ACAS-003",
        title: "TNPSC Group I / II / IV, SSC & Central Govt Services — Career Track & Guidance",
        company: "Tamil Nadu Public Service Commission & SSC",
        category: "academic",
        location: "Tamil Nadu & Central Government",
        experience: "Any Graduate (Arts / Science / Commerce)",
        qualification: "B.A. / B.Sc. / B.Com / Postgraduate",
        eventDate: "",
        contact: "Official Portal: tnpsc.gov.in • ssc.gov.in",
        applyUrl: "https://www.tnpsc.gov.in",
        description: "Dedicated government career updates and study mentorship for ACAS students & alumni preparing for TNPSC Group I, II, IIA, IV, VAO, TRB, and SSC examinations. Alumni serving in Govt departments can post tips and guidance in the comments.",
        imageUrl: "",
        images: [],
        postedBy: "ACAS Career Desk",
        postedBatch: "Aditanar Alumni Network",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-ACAS-004",
        title: "Life Sciences, Analytical Chemistry, Clinical Research & Collegiate Teaching (NET/SET)",
        company: "Pharma Labs, Research Institutes & Colleges",
        category: "internship",
        location: "Chennai / Hyderabad / Thoothukudi / Tamil Nadu",
        experience: "0 to 5 years",
        qualification: "B.Sc / M.Sc Zoology, Chemistry, Physics, English & Tamil",
        eventDate: "",
        contact: "Official Portal: ugcnet.nta.ac.in",
        applyUrl: "https://ugcnet.nta.ac.in",
        description: "Opportunities in QC/QA Analytical Chemistry, Clinical Research & Medical Coding, Aquaculture/Marine Biology, and Assistant Professor eligibility via UGC-NET / CSIR-NET / TNSET.",
        imageUrl: "",
        images: [],
        postedBy: "ACAS Career Desk",
        postedBatch: "Aditanar Alumni Network",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      }
    ],
    KHSS: [
      {
        id: "JOB-KHSS-HS-001",
        title: "After 10th Standard — Group Selection, Polytechnic Diploma, ITI & Govt Scholarships",
        company: "KHSS Alumni Higher Studies Guidance (10th Pass)",
        category: "higher-studies",
        location: "Sahupuram / Thoothukudi / Tamil Nadu",
        experience: "10th Standard Students & Parents",
        qualification: "10th Pass (SSLC / State Board / CBSE)",
        eventDate: "Admission & Counselling Guide (Post-Results)",
        contact: "TN DOTE Polytechnic: tndte.gov.in • Scholarships: scholarships.gov.in",
        applyUrl: "https://www.tndte.gov.in",
        description: "Complete roadmap after 10th: (1) Class 11/12 Streams — Bio-Maths (Medicine/Engg/Research), Computer Science-Maths (IT/Engg), Commerce-Accountancy (CA/CMA/Finance), or Pure Science/Arts; (2) 3-Year Polytechnic Diploma (Mechanical, Electrical, Civil, Chemical, Computer) with Lateral Entry to 2nd Year B.E./B.Tech; (3) Govt ITI NCVT trades for rapid industrial employment; (4) Scholarships via National Scholarship Portal (NSP) & state schemes. Alumni mentors can answer student doubts in the comments!",
        imageUrl: "",
        images: [],
        postedBy: "KHSS Alumni Career & Studies Desk",
        postedBatch: "Kamlavati Alumni Mentors",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-KHSS-HS-002",
        title: "After 12th (Science / Maths / Bio) — TNEA Engineering, JEE, NEET, IISER, TNAU & Defence NDA",
        company: "KHSS Alumni Higher Studies Guidance (12th Science)",
        category: "higher-studies",
        location: "Anna University / NITs / IITs / Medical & Science Colleges",
        experience: "12th Standard Science Students",
        qualification: "12th Pass (PCM / PCB / CS)",
        eventDate: "Entrance & Counselling Guide",
        contact: "TNEA: tneaonline.org • JEE/NEET: nta.ac.in • NDA: upsc.gov.in",
        applyUrl: "https://www.tneaonline.org",
        description: "Key pathways after 12th Science: (1) Engineering — TNEA (Anna University / Govt & Aided Colleges), JEE Main & Advanced (NITs/IITs/IIITs); (2) Medical & Allied Health — NEET-UG (MBBS, BDS, AYUSH), B.Sc Nursing, B.Pharm, Physiotherapy; (3) Pure Science & Research — IISER Aptitude Test, NISER-NEST, B.Sc Physics/Chemistry/Maths; (4) Agriculture & Fisheries — TNAU / TNJFU; (5) Defence — UPSC NDA & Indian Navy B.Tech entry. Students who got admitted or need guidance can comment below!",
        imageUrl: "",
        images: [],
        postedBy: "KHSS Alumni Career & Studies Desk",
        postedBatch: "Kamlavati Alumni Mentors",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-KHSS-HS-003",
        title: "After 12th (Commerce, Arts & All Streams) — CA, CMA, CUET, CLAT Law, B.Com & Design",
        company: "KHSS Alumni Higher Studies Guidance (12th Commerce & Arts)",
        category: "higher-studies",
        location: "Central Universities / ICAI / NLUs / Tamil Nadu Colleges",
        experience: "12th Standard Commerce, Arts & General Students",
        qualification: "12th Pass (Any Stream)",
        eventDate: "Admissions & Professional Courses",
        contact: "CUET: exams.nta.ac.in/CUET-UG • CA: icai.org • Law: consortiumofnlus.ac.in",
        applyUrl: "https://exams.nta.ac.in/CUET-UG/",
        description: "High-growth paths after 12th Commerce/Arts: (1) Chartered Accountancy (CA Foundation via ICAI), Cost & Management Accounting (CMA), Company Secretary (CS); (2) CUET-UG for Central Universities (DU, BHU, Pondicherry Univ, Central Univ of TN); (3) 5-Year Integrated Law (BA LLB / BBA LLB via CLAT & TNDALU); (4) B.Com (Accounting & Finance / CS), BBA, B.Sc Visual Communication, Hotel Management & Aviation.",
        imageUrl: "",
        images: [],
        postedBy: "KHSS Alumni Career & Studies Desk",
        postedBatch: "Kamlavati Alumni Mentors",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-KHSS-HS-004",
        title: "Scholarships, Education Loans & Free Govt Learning Portals for 10th / 12th Students",
        company: "NSP, TN Govt Schemes, AICTE Pragati/Saksham & Vidya Lakshmi",
        category: "higher-studies",
        location: "Tamil Nadu & Pan-India",
        experience: "School & College Students",
        qualification: "10th / 12th / Diploma / UG Students",
        eventDate: "",
        contact: "Scholarships: scholarships.gov.in • Loans: vidyalakshmi.co.in",
        applyUrl: "https://scholarships.gov.in",
        description: "Financial support & free resources for KHSS students: National Scholarship Portal (NSP), Tamil Nadu Pudhumai Penn & Tamil Pudhalvan (₹1,000/month for Govt/Govt-aided school students entering higher education), AICTE Pragati (girls) & Saksham scholarships, Vidya Lakshmi single-window education loan portal, and free SWAYAM / NPTEL / Naan Mudhalvan skill courses.",
        imageUrl: "",
        images: [],
        postedBy: "KHSS Alumni Career & Studies Desk",
        postedBatch: "Kamlavati Alumni Mentors",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-KHSS-001",
        title: "Chemical Process Plant, Maintenance & Industrial Safety Careers (Tuticorin / Chennai Belt)",
        company: "Chemical, Alkali, Petrochemical & Manufacturing Industries",
        category: "full-time",
        location: "Sahupuram / Thoothukudi / Cuddalore / Chennai / Gujarat",
        experience: "Freshers (Diploma/B.E.) to 15 years",
        qualification: "Diploma / B.E. Chemical, Mechanical, Electrical / B.Sc & M.Sc Chemistry",
        eventDate: "",
        contact: "KHSS Alumni in industry can share walk-in flyers & openings above",
        applyUrl: "https://www.apprenticeshipindia.gov.in",
        description: "Opportunities in Process Operations, DCS Control Room, Plant Maintenance, Instrumentation, EHS Safety, and QA/QC Labs across chemical and manufacturing plants. Fresh Diploma & Engineering graduates can also register for NATS/NAPS Apprenticeships.",
        imageUrl: "",
        images: [],
        postedBy: "KHSS Alumni Career & Studies Desk",
        postedBatch: "Kamlavati Alumni Network",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-KHSS-002",
        title: "IT, Software Engineering, Data Analytics & Alumni Referral Network",
        company: "Tech & Global Capability Centres (GCCs)",
        category: "referral",
        location: "Chennai / Bengaluru / Hyderabad / Pune / Remote",
        experience: "0 to 10+ years",
        qualification: "B.E. / B.Tech / B.Sc CS / MCA / MBA",
        eventDate: "",
        contact: "Alumni working in IT can post active referral openings using Post Job / Flyer",
        applyUrl: "https://www.ncs.gov.in",
        description: "KHSS alumni across global software and product companies regularly help juniors with resume reviews, mock interviews, and employee referrals. Post open positions or ask for referral guidance in the comments!",
        imageUrl: "",
        images: [],
        postedBy: "KHSS Alumni Career & Studies Desk",
        postedBatch: "Kamlavati Alumni Network",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      }
    ],
    NITT: [
      {
        id: "JOB-NITT-001",
        title: "Welding Engineering, NDT Level III & Heavy Fabrication Careers (EPC, Energy, Oil & Gas)",
        company: "EPC, Power, Boiler, Defence & Heavy Engineering Leaders",
        category: "full-time",
        location: "Tiruchirappalli / Hazira / Mumbai / Chennai / Middle East",
        experience: "0 to 15+ years",
        qualification: "M.Tech Welding Engineering / M.E. Materials / IWE / CSWIP 3.1/3.2 / ASNT Level III",
        eventDate: "",
        contact: "Alumni in L&T, BHEL, Thermax & EPC firms can post openings via Post Job / Flyer",
        applyUrl: "https://www.nitt.edu/home/academics/departments/meta/",
        description: "High-demand roles for REC/NIT-T MME postgraduates in Welding Procedure Qualification (WPS/PQR), Robotics & Automated Welding, ASME/API Code Compliance, Failure Analysis, and Non-Destructive Testing (UT/RT/PAUT). Share open positions, walk-ins, and referral feedback below.",
        imageUrl: "",
        images: [],
        postedBy: "NITT MME Career Desk",
        postedBatch: "REC/NIT-T MME PG Alumni",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-NITT-002",
        title: "Steel Plants, Foundry Metallurgy, Heat Treatment & Automotive Materials Engineering",
        company: "Integrated Steel, Foundry & Automotive OEMs",
        category: "full-time",
        location: "Jamshedpur / Vijayanagar / Pune / Chennai / Bengaluru",
        experience: "0 to 15 years",
        qualification: "M.Tech Industrial Metallurgy / Materials Science / Ph.D",
        eventDate: "",
        contact: "Upload company recruitment flyers or referrals using Post Job / Flyer",
        applyUrl: "https://www.ncs.gov.in",
        description: "Core metallurgical roles across Steelmaking & Rolling, Ferrous/Non-Ferrous Foundries, Surface Engineering & Coatings, Heat Treatment Specification, Fractography, and Root Cause Failure Analysis (RCFA).",
        imageUrl: "",
        images: [],
        postedBy: "NITT MME Career Desk",
        postedBatch: "REC/NIT-T MME PG Alumni",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-NITT-003",
        title: "Aerospace Superalloys, Additive Manufacturing & Defence Materials R&D (DRDO / ISRO / HAL / MIDHANI)",
        company: "National Aerospace & Defence Research Organisations",
        category: "academic",
        location: "Hyderabad / Bengaluru / Thiruvananthapuram / Pan-India",
        experience: "Freshers (M.Tech / Ph.D) & Experienced Researchers",
        qualification: "M.E. / M.Tech / M.S. (by Research) / Ph.D in Metallurgy & Materials",
        eventDate: "",
        contact: "Official Portals: rac.gov.in • isro.gov.in/Careers.html",
        applyUrl: "https://rac.gov.in",
        description: "R&D scientist & engineering roles in Titanium/Nickel Superalloys, Powder Metallurgy, Metal 3D Printing (LPBF/DED), High-Temperature Coatings, and Composite Materials for aerospace & defence applications.",
        imageUrl: "",
        images: [],
        postedBy: "NITT MME Career Desk",
        postedBatch: "REC/NIT-T MME PG Alumni",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      },
      {
        id: "JOB-NITT-004",
        title: "EV Battery Materials, Semiconductor Packaging, Corrosion & Doctoral/Postdoc Fellowships",
        company: "Clean Energy, Electronics R&D & Global Universities",
        category: "internship",
        location: "Bengaluru / Chennai / Pune / Global Labs",
        experience: "M.Tech / M.S. / Ph.D Scholars",
        qualification: "M.Tech Materials Science / M.S. / Ph.D",
        eventDate: "",
        contact: "NIT Trichy MME Dept: nitt.edu/home/academics/departments/meta/",
        applyUrl: "https://www.nitt.edu/home/academics/departments/meta/",
        description: "Emerging materials careers in Lithium/Sodium-ion Battery Electrodes, Electronic Packaging & Solder Metallurgy, Hydrogen Embrittlement & Corrosion Protection, and international Ph.D/Postdoc fellowships.",
        imageUrl: "",
        images: [],
        postedBy: "NITT MME Career Desk",
        postedBatch: "REC/NIT-T MME PG Alumni",
        postedDate: "2026-12-03",
        timestamp: "2026-12-03 14:05:00 IST",
        benefitedCount: 1,
        comments: []
      }
    ]
  };

  const CATEGORY_LABELS = {
    "full-time": "Full-Time Job",
    "walk-in": "Walk-In Interview",
    "internship": "Internship / Fresher",
    "referral": "Alumni Referral",
    "academic": "Academic / Research"
  };
  if (CONFIG.code === "KHSS") {
    CATEGORY_LABELS["higher-studies"] = "10th / 12th Higher Studies";
  }

  const OUTCOME_LABELS = {
    "benefited": "Benefited / Helpful",
    "applied": "Applied / Attending",
    "shortlisted": "Shortlisted / Interviewed",
    "hired": "Got Hired / Placed!",
    "shared": "Shared with Juniors",
    "question": "Question / Clarification"
  };
  if (CONFIG.code === "KHSS") {
    OUTCOME_LABELS["guided"] = "Got Admission / Guidance";
  }

  let activeCategory = "all";
  let searchQuery = "";
  let stagedFlyers = [];
  let lightboxState = { jobId: null, index: 0 };

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getIstTimestamp() {
    return new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).replace(",", "") + " IST";
  }

  function getDirectFeatureUrl(jobId) {
    const base = (window.location.origin && window.location.origin !== "null" && !window.location.origin.startsWith("file"))
      ? (window.location.origin + window.location.pathname).replace(/index\.html$/, "")
      : (CONFIG.portalUrl + "/");
    const cleanBase = base.endsWith("/") ? base : (base + "/");
    return jobId ? `${cleanBase}#jobs?id=${encodeURIComponent(jobId)}` : `${cleanBase}#jobs`;
  }

  function getStoredDeletedIds() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CONFIG.deletedKey) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function addDeletedId(id) {
    const list = getStoredDeletedIds();
    if (!list.includes(id)) {
      list.push(id);
      try { localStorage.setItem(CONFIG.deletedKey, JSON.stringify(list)); } catch (e) {}
    }
  }

  function getStoredJobs() {
    let stored = null;
    try {
      const raw = localStorage.getItem(CONFIG.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) stored = parsed;
      }
    } catch (e) {}

    const deletedIds = getStoredDeletedIds();
    const list = stored ? [...stored] : [];

    // Ensure curated project seeds are present unless explicitly deleted by admin
    const projectSeeds = PROJECT_SEEDS[CONFIG.code] || [];
    let addedSeed = false;
    projectSeeds.forEach((seed) => {
      if (deletedIds.includes(seed.id)) return;
      const exists = list.some(j => j && j.id === seed.id);
      if (!exists) {
        list.push(JSON.parse(JSON.stringify(seed)));
        addedSeed = true;
      }
    });

    if ((!stored || addedSeed) && list.length > 0) {
      saveStoredJobs(list);
    }
    return list;
  }

  function saveStoredJobs(list) {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(list));
    } catch (e) {
      console.warn("[Jobs Board] Storage quota notice:", e);
    }
  }

  function getBenefitedMap() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CONFIG.benefitedKey) || "{}");
      return (parsed && typeof parsed === "object") ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function setBenefitedLocal(jobId, state) {
    const map = getBenefitedMap();
    map[jobId] = !!state;
    try { localStorage.setItem(CONFIG.benefitedKey, JSON.stringify(map)); } catch (e) {}
  }

  function getCurrentMemberProfile() {
    const session = typeof getMobileAuthSession === "function" ? getMobileAuthSession() : null;
    if (session && session.phone) {
      if (session.registered && session.alumnusId && typeof getStoredAlumni === "function") {
        const person = getStoredAlumni().find(a => a && a.id === session.alumnusId);
        if (person) {
          return {
            name: `${person.salutation ? person.salutation + " " : ""}${person.fullName}`.trim(),
            batch: `${person.batchYear || ""} ${person.degree || ""}`.trim() || CONFIG.shortName,
            alumnusId: person.id
          };
        }
      }
      return {
        name: session.name || "Verified Alumni Member",
        batch: CONFIG.shortName,
        alumnusId: session.alumnusId || ""
      };
    }
    return { name: "", batch: "", alumnusId: "" };
  }

  function getActiveWebhookUrl() {
    const syncEngine = CONFIG.syncSystem();
    if (syncEngine) {
      if (typeof syncEngine.getWebhookUrl === "function") {
        const u = syncEngine.getWebhookUrl();
        if (u) return u;
      }
      if (syncEngine.STORAGE_KEY_WEBHOOK) {
        const local = localStorage.getItem(syncEngine.STORAGE_KEY_WEBHOOK);
        if (local && local.startsWith("https://script.google.com/macros/s/")) return local.trim();
      }
    }
    const def = CONFIG.defaultWebhook();
    return (def && def.startsWith("https://script.google.com/macros/s/")) ? def.trim() : "";
  }

  function notifyToast(msg) {
    if (typeof showAppToast === "function") {
      showAppToast(msg);
    } else {
      console.log("[Jobs Board]", msg);
    }
  }

  function compressJobImage(file, maxDimension = 1600, quality = 0.85) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = (e) => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (w > h && w > maxDimension) {
            h = Math.round((h * maxDimension) / w);
            w = maxDimension;
          } else if (h >= w && h > maxDimension) {
            w = Math.round((w * maxDimension) / h);
            h = maxDimension;
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL("image/jpeg", quality);
          resolve({
            dataUrl: dataUrl,
            name: file.name || `job_flyer_${Date.now()}.jpg`,
            mimeType: "image/jpeg"
          });
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function uploadFlyerToGoogleDrive(flyer, uploaderName, alumnusId, jobId) {
    const webhookUrl = getActiveWebhookUrl();
    if (!webhookUrl || !flyer || !flyer.dataUrl || !flyer.dataUrl.startsWith("data:")) {
      return flyer ? flyer.dataUrl : "";
    }
    try {
      const sep = webhookUrl.includes("?") ? "&" : "?";
      const resp = await fetch(`${webhookUrl}${sep}action=uploadCommunityFile&_t=${Date.now()}`, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "uploadCommunityFile",
          fileName: flyer.name || `job_${jobId}.jpg`,
          mimeType: flyer.mimeType || "image/jpeg",
          base64Data: flyer.dataUrl,
          uploaderName: uploaderName || "Alumni Member",
          alumnusId: alumnusId || "",
          category: "Jobs & Careers",
          discussionId: jobId
        })
      });
      if (resp.ok) {
        const json = await resp.json();
        if (json && json.status === "success" && json.url) {
          return json.url;
        }
      }
    } catch (e) {
      console.warn("[Jobs Board] Drive upload fallback to local image:", e);
    }
    return flyer.dataUrl;
  }

  function pushToCloud(action, payload) {
    const syncEngine = CONFIG.syncSystem();
    if (syncEngine && typeof syncEngine.queuePendingSync === "function") {
      try { syncEngine.queuePendingSync({ action, ...payload }); } catch (e) {}
    }
    if (syncEngine && typeof syncEngine.dispatchCloudPush === "function") {
      try { syncEngine.dispatchCloudPush(action, payload); return; } catch (e) {}
    }
    const webhookUrl = getActiveWebhookUrl();
    if (!webhookUrl) return;
    try {
      const sep = webhookUrl.includes("?") ? "&" : "?";
      fetch(`${webhookUrl}${sep}action=${encodeURIComponent(action)}&_t=${Date.now()}`, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action, data: payload })
      }).catch(() => {});
    } catch (e) {}
  }

  function isUserTypingInJobs() {
    const active = document.activeElement;
    if (!active) return false;
    const tag = active.tagName;
    if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") return false;
    return !!(active.closest("#jobs") || active.closest("#modal-upload-job"));
  }

  function buildWhatsAppInviteText() {
    const directUrl = getDirectFeatureUrl();
    if (CONFIG.code === "KHSS") {
      return (
        `💼🎓 *New Feature on ${CONFIG.shortName} Portal: Jobs, Careers & 10th/12th Higher Studies Hub!*\n\n` +
        `Alumni, students & parents can now:\n` +
        `✅ Explore *Higher Studies guides after 10th & 12th* (TNEA, JEE, NEET, Polytechnic, CA, CUET, Scholarships)\n` +
        `✅ Upload job openings, walk-in flyers & alumni referrals directly\n` +
        `✅ Share benefited outcomes & comments on every listing\n\n` +
        `🔗 *Direct Link (Jobs, Careers & Higher Studies):*\n${directUrl}`
      );
    }
    return (
      `💼 *New Feature on ${CONFIG.shortName} Portal: Jobs & Career Opportunities Hub!*\n\n` +
      `Alumni & students can now:\n` +
      `✅ Browse relevant career tracks & upload job openings, walk-in interviews & referrals directly\n` +
      `✅ Share benefited outcomes & comments on each opportunity\n` +
      `✅ Forward openings directly to batchmates & juniors\n\n` +
      `🔗 *Direct Link (Jobs & Careers):*\n${directUrl}`
    );
  }

  function getFilteredJobs() {
    const all = getStoredJobs();
    return all.filter(job => {
      if (!job) return false;
      if (activeCategory !== "all" && (job.category || "full-time") !== activeCategory) {
        return false;
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const hay = [
          job.title, job.company, job.location, job.experience,
          job.qualification, job.description, job.contact, job.postedBy, job.postedBatch
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getCardMediaList(job) {
    if (Array.isArray(job.images) && job.images.length > 0) {
      return job.images.filter(Boolean);
    }
    return job.imageUrl ? [job.imageUrl] : [];
  }

  function renderJobCardHtml(job) {
    const photos = getCardMediaList(job);
    const cat = job.category || "full-time";
    const catLabel = CATEGORY_LABELS[cat] || "Job Opening";
    const benefitedMap = getBenefitedMap();
    const isBenefited = !!benefitedMap[job.id];
    const benefitedCount = Math.max(0, parseInt(job.benefitedCount, 10) || 0);
    const comments = Array.isArray(job.comments) ? job.comments : [];
    const profile = getCurrentMemberProfile();
    const isAdmin = typeof isSuperAdminAuthenticated === "function" && isSuperAdminAuthenticated();

    return `
      <article class="job-card" id="job-card-${escapeHtml(job.id)}" data-job-id="${escapeHtml(job.id)}">
        ${photos.length > 0 ? `
          <div class="job-card-media" onclick="ALUMNI_JOBS_BOARD.openLightbox('${escapeHtml(job.id)}', 0)" title="Click to view full flyer">
            <img src="${escapeHtml(photos[0])}" alt="${escapeHtml(job.title)}" loading="lazy" onerror="this.onerror=null;this.src='og-preview-square.jpg';">
            <div class="job-media-badges">
              <span class="job-type-badge cat-${escapeHtml(cat)}"><i class="fa-solid fa-briefcase"></i> ${escapeHtml(catLabel)}</span>
              <span class="job-zoom-hint"><i class="fa-solid fa-magnifying-glass-plus"></i> Zoom Flyer</span>
            </div>
          </div>
          ${photos.length > 1 ? `
            <div class="job-multi-strip">
              ${photos.map((src, idx) => `
                <div class="job-multi-thumb" onclick="ALUMNI_JOBS_BOARD.openLightbox('${escapeHtml(job.id)}', ${idx})" title="Flyer #${idx + 1}">
                  <img src="${escapeHtml(src)}" alt="Flyer ${idx + 1}">
                </div>
              `).join("")}
            </div>
          ` : ""}
        ` : `
          <div style="padding: 0.9rem 1.25rem 0; display: flex; justify-content: space-between; align-items: center;">
            <span class="job-type-badge cat-${escapeHtml(cat)}"><i class="fa-solid fa-briefcase"></i> ${escapeHtml(catLabel)}</span>
          </div>
        `}

        <div class="job-card-body">
          <div class="job-card-header-row">
            <div>
              <h3 class="job-card-title">${escapeHtml(job.title)}</h3>
              ${job.company ? `<div class="job-card-company"><i class="fa-solid fa-building"></i> ${escapeHtml(job.company)}</div>` : ""}
            </div>
          </div>

          <div class="job-meta-chips">
            ${job.location ? `<span class="job-meta-chip"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(job.location)}</span>` : ""}
            ${job.experience ? `<span class="job-meta-chip"><i class="fa-solid fa-clock-rotate-left"></i> ${escapeHtml(job.experience)}</span>` : ""}
            ${job.qualification ? `<span class="job-meta-chip"><i class="fa-solid fa-user-graduate"></i> ${escapeHtml(job.qualification)}</span>` : ""}
            ${job.eventDate ? `<span class="job-meta-chip chip-date"><i class="fa-solid fa-calendar-day"></i> ${escapeHtml(job.eventDate)}</span>` : ""}
          </div>

          ${job.description ? `<p class="job-card-desc">${escapeHtml(job.description)}</p>` : ""}

          ${(job.contact || job.applyUrl) ? `
            <div class="job-contact-box">
              ${job.contact ? `<div><strong><i class="fa-solid fa-address-card"></i> Contact / How to Apply:</strong> ${escapeHtml(job.contact)}</div>` : ""}
              ${job.applyUrl ? `<div><strong><i class="fa-solid fa-arrow-up-right-from-square"></i> Link:</strong> <a href="${escapeHtml(job.applyUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(job.applyUrl)}</a></div>` : ""}
            </div>
          ` : ""}

          <div class="job-poster-row">
            <span><i class="fa-solid fa-user-check"></i> Posted by <strong>${escapeHtml(job.postedBy || "Alumnus")}</strong>${job.postedBatch ? ` (${escapeHtml(job.postedBatch)})` : ""}</span>
            <span>${escapeHtml(job.postedDate || job.timestamp || "")}</span>
          </div>
        </div>

        <div class="job-card-actions">
          <div class="job-actions-left">
            <button type="button" class="btn-job-action ${isBenefited ? "is-benefited" : ""}" onclick="ALUMNI_JOBS_BOARD.toggleBenefited('${escapeHtml(job.id)}')" title="Mark that this post helped you">
              <i class="fa-solid fa-thumbs-up"></i>
              <span>${isBenefited ? "Benefited" : "I Benefited"} (${benefitedCount})</span>
            </button>
            <button type="button" class="btn-job-action btn-wa" onclick="ALUMNI_JOBS_BOARD.shareJobWhatsApp('${escapeHtml(job.id)}')" title="Share this opening on WhatsApp">
              <i class="fa-brands fa-whatsapp"></i> Share
            </button>
            <button type="button" class="btn-job-action" onclick="ALUMNI_JOBS_BOARD.copyJobLink('${escapeHtml(job.id)}')" title="Copy direct link to this job">
              <i class="fa-solid fa-link"></i> Link
            </button>
          </div>
          <div class="job-actions-right">
            ${isAdmin ? `
              <button type="button" class="btn-job-action btn-del" onclick="ALUMNI_JOBS_BOARD.deleteJob('${escapeHtml(job.id)}')" title="Delete post (Super Admin)">
                <i class="fa-solid fa-trash"></i>
              </button>
            ` : ""}
          </div>
        </div>

        <div class="job-comments-panel">
          <div class="job-comments-header">
            <span class="job-comments-title"><i class="fa-solid fa-comments" style="color: #4f46e5;"></i> Benefited Alumni Comments &amp; Outcomes (${comments.length})</span>
          </div>

          <div class="job-comments-list" id="job-comments-list-${escapeHtml(job.id)}">
            ${comments.length > 0 ? comments.map(c => {
              const outKey = c.outcome || "benefited";
              const outLabel = OUTCOME_LABELS[outKey] || outKey;
              const tagClass = outKey === "question" ? "tag-question" : (outKey === "applied" ? "tag-applied" : "");
              return `
                <div class="job-comment-item">
                  <div class="job-comment-top">
                    <div>
                      <span class="job-comment-author">${escapeHtml(c.authorName || "Alumni Member")}</span>
                      ${c.authorBatch ? `<span class="job-comment-batch"> &bull; ${escapeHtml(c.authorBatch)}</span>` : ""}
                    </div>
                    <span class="job-outcome-badge ${tagClass}">${escapeHtml(outLabel)}</span>
                  </div>
                  <p class="job-comment-text">${escapeHtml(c.comment)}</p>
                  <div class="job-comment-time">
                    <span>${escapeHtml(c.timestamp || "")}</span>
                    ${isAdmin ? `<button type="button" style="background:none;border:none;color:#dc2626;cursor:pointer;font-size:0.72rem;" onclick="ALUMNI_JOBS_BOARD.deleteComment('${escapeHtml(job.id)}','${escapeHtml(c.id)}')">Delete</button>` : ""}
                  </div>
                </div>
              `;
            }).join("") : `<div class="job-comment-empty">No comments yet — if you applied, got shortlisted, or benefited from this opening, share your experience below!</div>`}
          </div>

          <form class="job-comment-form" onsubmit="ALUMNI_JOBS_BOARD.submitComment('${escapeHtml(job.id)}', event)">
            <div class="job-comment-form-row">
              <input type="text" id="job-comment-name-${escapeHtml(job.id)}" placeholder="Your Name *" value="${escapeHtml(profile.name)}" required>
              <input type="text" id="job-comment-batch-${escapeHtml(job.id)}" placeholder="Batch / Dept (optional)" value="${escapeHtml(profile.batch)}">
              <select id="job-comment-outcome-${escapeHtml(job.id)}" aria-label="Benefit / Outcome">
                <option value="benefited">Benefited / Helpful</option>
                ${CONFIG.code === "KHSS" ? `<option value="guided">Got Admission / Guidance</option>` : ""}
                <option value="applied">Applied / Attending</option>
                <option value="shortlisted">Shortlisted / Interviewed</option>
                <option value="hired">Got Hired / Placed!</option>
                <option value="shared">Shared with Juniors</option>
                <option value="question">Question / Clarification</option>
              </select>
            </div>
            <textarea id="job-comment-text-${escapeHtml(job.id)}" placeholder="Share how this helped you, interview feedback, or a helpful comment for batchmates..." required></textarea>
            <button type="submit" class="btn-job-comment-submit">
              <i class="fa-solid fa-paper-plane"></i> Post Comment
            </button>
          </form>
        </div>
      </article>
    `;
  }

  function renderJobsBoard() {
    const root = document.getElementById("jobs-board-root");
    if (!root) return;

    const allJobs = getStoredJobs();
    const filtered = getFilteredJobs();
    const totalComments = allJobs.reduce((acc, j) => acc + (Array.isArray(j.comments) ? j.comments.length : 0), 0);
    const totalBenefited = allJobs.reduce((acc, j) => acc + (parseInt(j.benefitedCount, 10) || 0), 0);

    root.innerHTML = `
      <div class="jobs-hero-toolbar">
        <div class="jobs-toolbar-stats">
          <span class="jobs-stat-pill pill-accent"><i class="fa-solid fa-briefcase"></i> ${allJobs.length} Active Openings</span>
          <span class="jobs-stat-pill pill-green"><i class="fa-solid fa-thumbs-up"></i> ${totalBenefited} Benefited</span>
          <span class="jobs-stat-pill"><i class="fa-solid fa-comments"></i> ${totalComments} Comments</span>
        </div>
        <div class="jobs-toolbar-actions">
          <button type="button" class="btn-jobs-upload" onclick="ALUMNI_JOBS_BOARD.openUploadModal()">
            <i class="fa-solid fa-cloud-arrow-up"></i> Post Job / Flyer
          </button>
          <button type="button" class="btn-jobs-whatsapp-share" onclick="ALUMNI_JOBS_BOARD.shareFeatureWhatsApp()">
            <i class="fa-brands fa-whatsapp"></i> Share Feature to WhatsApp
          </button>
          <button type="button" class="btn-jobs-copy-direct" onclick="ALUMNI_JOBS_BOARD.copyFeatureLink()">
            <i class="fa-solid fa-link"></i> Copy Direct Link
          </button>
        </div>
      </div>

      <div class="jobs-filter-bar">
        <div class="jobs-category-pills">
          <button type="button" class="jobs-cat-btn ${activeCategory === "all" ? "active" : ""}" onclick="ALUMNI_JOBS_BOARD.setCategory('all')">All (${allJobs.length})</button>
          ${Object.keys(CATEGORY_LABELS).map(catKey => `
            <button type="button" class="jobs-cat-btn ${activeCategory === catKey ? "active" : ""}" onclick="ALUMNI_JOBS_BOARD.setCategory('${catKey}')">${escapeHtml(CATEGORY_LABELS[catKey])}</button>
          `).join("")}
        </div>
        <div class="jobs-search-box">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" id="jobs-search-input" placeholder="Search role, company, location, skill..." value="${escapeHtml(searchQuery)}" oninput="ALUMNI_JOBS_BOARD.setSearch(this.value)">
        </div>
      </div>

      ${filtered.length > 0 ? `
        <div class="jobs-grid" id="jobs-grid">
          ${filtered.map(renderJobCardHtml).join("")}
        </div>
      ` : `
        <div class="jobs-empty-state">
          <i class="fa-solid fa-briefcase"></i>
          <h3>${allJobs.length === 0 ? "No Job Openings Posted Yet" : "No Matching Openings Found"}</h3>
          <p>${allJobs.length === 0 ? "Be the first alumnus to upload a hiring flyer, walk-in interview notice, internship, or referral for fellow alumni & students!" : "Try clearing your search or switching category filters."}</p>
          <button type="button" class="btn-jobs-upload" style="margin-top: 0.75rem;" onclick="ALUMNI_JOBS_BOARD.openUploadModal()">
            <i class="fa-solid fa-cloud-arrow-up"></i> Upload First Job / Flyer
          </button>
        </div>
      `}
    `;
  }

  function injectModals() {
    if (document.getElementById("modal-upload-job")) return;
    const container = document.createElement("div");
    container.id = "jobs-dynamic-modals";
    container.innerHTML = `
      <!-- Upload Job / Flyer Modal -->
      <div id="modal-upload-job" class="job-modal-backdrop" onclick="if(event.target===this)ALUMNI_JOBS_BOARD.closeUploadModal()">
        <div class="job-upload-dialog" role="dialog" aria-modal="true" aria-labelledby="job-upload-modal-title">
          <div class="job-upload-header">
            <h3 id="job-upload-modal-title"><i class="fa-solid fa-briefcase"></i> Post a Job Opening / Walk-In / Referral</h3>
            <button type="button" class="job-upload-close" onclick="ALUMNI_JOBS_BOARD.closeUploadModal()" aria-label="Close">&times;</button>
          </div>
          <form id="form-upload-job" onsubmit="ALUMNI_JOBS_BOARD.handleUploadSubmit(event)">
            <div class="job-upload-body">
              <div class="job-dropzone" id="job-flyer-dropzone" onclick="document.getElementById('job-flyer-file-input').click()">
                <i class="fa-solid fa-cloud-arrow-up" style="font-size: 1.8rem; color: #4f46e5; margin-bottom: 0.35rem;"></i>
                <div style="font-weight: 700; color: #1e293b;">Click or Drop Job Flyer / Poster Image(s) Here</div>
                <div style="font-size: 0.78rem; color: #64748b; margin-top: 0.2rem;">Supports JPG, PNG, WebP screenshots or recruitment posters (optional)</div>
                <input type="file" id="job-flyer-file-input" accept="image/*" multiple style="display:none;" onchange="ALUMNI_JOBS_BOARD.handleFileSelect(event)">
              </div>
              <div id="job-staged-previews" class="job-staged-previews"></div>

              <div class="job-form-grid">
                <div class="job-field full-span">
                  <label for="job-input-title">Job Title / Role(s) *</label>
                  <input type="text" id="job-input-title" placeholder="e.g., Senior Metallurgist / Graduate Engineer Trainee" required>
                </div>
                <div class="job-field">
                  <label for="job-input-company">Company / Organization *</label>
                  <input type="text" id="job-input-company" placeholder="e.g., Ace Micromatic Group" required>
                </div>
                <div class="job-field">
                  <label for="job-input-category">Opportunity Type *</label>
                  <select id="job-input-category" required>
                    <option value="full-time">Full-Time Job</option>
                    <option value="walk-in">Walk-In Interview</option>
                    <option value="internship">Internship / Fresher</option>
                    <option value="referral">Alumni Referral</option>
                    <option value="academic">Academic / Research</option>
                    ${CONFIG.code === "KHSS" ? `<option value="higher-studies">10th / 12th Higher Studies</option>` : ""}
                  </select>
                </div>
                <div class="job-field">
                  <label for="job-input-location">Location *</label>
                  <input type="text" id="job-input-location" placeholder="e.g., Bengaluru / Chennai / Remote" required>
                </div>
                <div class="job-field">
                  <label for="job-input-experience">Experience Required</label>
                  <input type="text" id="job-input-experience" placeholder="e.g., Freshers / 2 to 5 years">
                </div>
                <div class="job-field">
                  <label for="job-input-qualification">Qualification / Degree</label>
                  <input type="text" id="job-input-qualification" placeholder="e.g., B.E./B.Tech, M.Sc Physics, Diploma">
                </div>
                <div class="job-field">
                  <label for="job-input-eventdate">Walk-In Date / Last Date (if any)</label>
                  <input type="text" id="job-input-eventdate" placeholder="e.g., Sunday, 6 Dec 2026 • 9:30 AM">
                </div>
                <div class="job-field">
                  <label for="job-input-contact">Contact Email / Phone / HR Name</label>
                  <input type="text" id="job-input-contact" placeholder="e.g., hr@company.com / +91 98XXXXXXXX">
                </div>
                <div class="job-field">
                  <label for="job-input-applyurl">Apply / Company URL (optional)</label>
                  <input type="url" id="job-input-applyurl" placeholder="https://...">
                </div>
                <div class="job-field">
                  <label for="job-input-poster">Your Name *</label>
                  <input type="text" id="job-input-poster" placeholder="Your Full Name" required>
                </div>
                <div class="job-field">
                  <label for="job-input-batch">Your Batch / Department</label>
                  <input type="text" id="job-input-batch" placeholder="e.g., 2012 Batch">
                </div>
                <div class="job-field full-span">
                  <label for="job-input-desc">Job Details / Skills / Instructions</label>
                  <textarea id="job-input-desc" placeholder="Key skills, roles available, documents to carry, or referral instructions..."></textarea>
                </div>
              </div>
            </div>
            <div class="job-upload-footer">
              <button type="button" class="btn-jobs-copy-direct" onclick="ALUMNI_JOBS_BOARD.closeUploadModal()">Cancel</button>
              <button type="submit" id="btn-submit-job" class="btn-jobs-upload"><i class="fa-solid fa-paper-plane"></i> Publish Job Opening</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Lightbox Modal for Flyer Zoom & Download -->
      <div id="modal-job-lightbox" class="job-lightbox-backdrop" onclick="if(event.target===this)ALUMNI_JOBS_BOARD.closeLightbox()">
        <div class="job-lightbox-topbar">
          <div id="job-lightbox-title" style="font-weight: 700; font-size: 0.95rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 65vw;">Flyer Preview</div>
          <div style="display: flex; gap: 0.5rem;">
            <a id="job-lightbox-download" href="#" download="job-flyer.jpg" class="btn-job-action" style="text-decoration:none;"><i class="fa-solid fa-download"></i> Download</a>
            <button type="button" class="btn-job-action" onclick="ALUMNI_JOBS_BOARD.closeLightbox()">&times; Close</button>
          </div>
        </div>
        <img id="job-lightbox-img" class="job-lightbox-img" src="" alt="Job Flyer">
      </div>
    `;
    document.body.appendChild(container);

    const dz = document.getElementById("job-flyer-dropzone");
    if (dz) {
      dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("drag-over"); });
      dz.addEventListener("dragleave", () => dz.classList.remove("drag-over"));
      dz.addEventListener("drop", async (e) => {
        e.preventDefault();
        dz.classList.remove("drag-over");
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          await processSelectedFiles(e.dataTransfer.files);
        }
      });
    }
  }

  function renderStagedPreviews() {
    const wrap = document.getElementById("job-staged-previews");
    if (!wrap) return;
    wrap.innerHTML = stagedFlyers.map((item, idx) => `
      <div class="job-staged-item">
        <img src="${escapeHtml(item.dataUrl)}" alt="Preview ${idx + 1}">
        <button type="button" class="job-staged-remove" onclick="ALUMNI_JOBS_BOARD.removeStagedFlyer(${idx})" title="Remove">&times;</button>
      </div>
    `).join("");
  }

  async function processSelectedFiles(fileList) {
    const files = Array.from(fileList).filter(f => f.type && f.type.startsWith("image/"));
    for (const file of files.slice(0, 5)) {
      try {
        const compressed = await compressJobImage(file);
        stagedFlyers.push(compressed);
      } catch (e) {
        console.warn("[Jobs Board] Failed to process image:", e);
      }
    }
    renderStagedPreviews();
  }

  function highlightDeepLinkedJob() {
    const hash = window.location.hash || "";
    if (!hash.startsWith("#jobs")) return;
    const match = hash.match(/[?&]id=([^&]+)/);
    if (!match) return;
    const targetId = decodeURIComponent(match[1]);
    setTimeout(() => {
      const card = document.getElementById(`job-card-${targetId}`);
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.classList.add("job-card-highlight");
        setTimeout(() => card.classList.remove("job-card-highlight"), 4000);
      }
    }, 250);
  }

  // Cloud Sync from Job_Opportunities tab (JSONP)
  async function syncJobsFromCloud() {
    const syncEngine = CONFIG.syncSystem();
    if (!syncEngine || typeof syncEngine.fetchJSONP !== "function") return;
    try {
      const table = await syncEngine.fetchJSONP("Job_Opportunities");
      if (!table || !table.rows || table.rows.length === 0) return;

      const remoteJobsMap = new Map();
      const remoteComments = [];

      for (let i = 0; i < table.rows.length; i++) {
        const r = table.rows[i];
        if (!r || !r.c) continue;
        const getVal = (idx) => (r.c[idx] && r.c[idx].v !== null && r.c[idx].v !== undefined) ? String(r.c[idx].v).trim() : "";

        const id = getVal(0);
        const timestamp = getVal(1);
        const entryType = getVal(2);
        const parentId = getVal(3);

        if (!id || id === "Entry ID" || id.startsWith("Job /")) continue;

        if (entryType.toLowerCase().includes("comment") || (parentId && parentId.length > 0)) {
          const commentText = getVal(10);
          if (!commentText) continue;
          remoteComments.push({
            id: id,
            jobId: parentId,
            timestamp: timestamp,
            authorName: getVal(4) || "Alumni Member",
            authorBatch: getVal(5),
            outcome: getVal(7) || "benefited",
            comment: commentText
          });
        } else {
          const title = getVal(6);
          if (!title) continue;
          let images = [];
          const imagesRaw = getVal(14);
          if (imagesRaw && imagesRaw.startsWith("[")) {
            try { images = JSON.parse(imagesRaw); } catch (e) {}
          } else if (imagesRaw) {
            images = [imagesRaw];
          }
          remoteJobsMap.set(id, {
            id: id,
            timestamp: timestamp,
            postedDate: timestamp.split(" ")[0] || "",
            postedBy: getVal(4) || "Alumnus",
            postedBatch: getVal(5),
            title: title,
            category: getVal(7) || "full-time",
            company: getVal(8),
            location: getVal(9),
            description: getVal(10),
            experience: getVal(11),
            qualification: getVal(12),
            contact: getVal(13),
            imageUrl: images[0] || "",
            images: images,
            applyUrl: getVal(15),
            eventDate: getVal(16),
            benefitedCount: Math.max(0, parseInt(getVal(17), 10) || 0),
            comments: []
          });
        }
      }

      remoteComments.forEach(c => {
        const parent = remoteJobsMap.get(c.jobId);
        if (parent) parent.comments.push(c);
      });

      if (remoteJobsMap.size === 0) return;

      const localJobs = getStoredJobs();
      const deletedIds = getStoredDeletedIds();
      const mergedMap = new Map();

      localJobs.forEach(j => {
        if (j && j.id && !deletedIds.includes(j.id)) {
          mergedMap.set(j.id, j);
        }
      });

      let changed = false;
      remoteJobsMap.forEach((rJob, rId) => {
        if (deletedIds.includes(rId)) return;
        const existing = mergedMap.get(rId);
        if (!existing) {
          mergedMap.set(rId, rJob);
          changed = true;
        } else {
          if ((rJob.benefitedCount || 0) > (existing.benefitedCount || 0)) {
            existing.benefitedCount = rJob.benefitedCount;
            changed = true;
          }
          const existingComments = Array.isArray(existing.comments) ? existing.comments : [];
          rJob.comments.forEach(rc => {
            if (!existingComments.some(lc => lc && (lc.id === rc.id || (lc.authorName === rc.authorName && lc.comment === rc.comment)))) {
              existingComments.push(rc);
              changed = true;
            }
          });
          existing.comments = existingComments;
        }
      });

      if (changed) {
        saveStoredJobs(Array.from(mergedMap.values()));
        if (!isUserTypingInJobs()) {
          renderJobsBoard();
        }
      }
    } catch (e) {
      // Tab may not yet be created in Google Sheets; local + AUPA seeds continue cleanly
    }
  }

  window.ALUMNI_JOBS_BOARD = {
    init: function () {
      injectModals();
      renderJobsBoard();
      highlightDeepLinkedJob();
      setTimeout(syncJobsFromCloud, 1200);
      setInterval(() => {
        if (!document.hidden && !isUserTypingInJobs()) {
          syncJobsFromCloud();
        }
      }, 20000);
    },

    render: renderJobsBoard,

    setCategory: function (cat) {
      activeCategory = cat || "all";
      renderJobsBoard();
    },

    setSearch: function (q) {
      searchQuery = (q || "").trim();
      renderJobsBoard();
      const input = document.getElementById("jobs-search-input");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    },

    openUploadModal: function () {
      injectModals();
      stagedFlyers = [];
      renderStagedPreviews();
      const profile = getCurrentMemberProfile();
      const posterInput = document.getElementById("job-input-poster");
      const batchInput = document.getElementById("job-input-batch");
      if (posterInput && profile.name && !posterInput.value) posterInput.value = profile.name;
      if (batchInput && profile.batch && !batchInput.value) batchInput.value = profile.batch;
      const modal = document.getElementById("modal-upload-job");
      if (modal) modal.classList.add("is-open");
    },

    closeUploadModal: function () {
      const modal = document.getElementById("modal-upload-job");
      if (modal) modal.classList.remove("is-open");
    },

    handleFileSelect: async function (e) {
      if (e && e.target && e.target.files) {
        await processSelectedFiles(e.target.files);
      }
    },

    removeStagedFlyer: function (idx) {
      if (idx >= 0 && idx < stagedFlyers.length) {
        stagedFlyers.splice(idx, 1);
        renderStagedPreviews();
      }
    },

    handleUploadSubmit: async function (e) {
      e.preventDefault();
      const btn = document.getElementById("btn-submit-job");
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Publishing...';
      }

      const title = (document.getElementById("job-input-title") || {}).value.trim();
      const company = (document.getElementById("job-input-company") || {}).value.trim();
      const category = (document.getElementById("job-input-category") || {}).value || "full-time";
      const location = (document.getElementById("job-input-location") || {}).value.trim();
      const experience = (document.getElementById("job-input-experience") || {}).value.trim();
      const qualification = (document.getElementById("job-input-qualification") || {}).value.trim();
      const eventDate = (document.getElementById("job-input-eventdate") || {}).value.trim();
      const contact = (document.getElementById("job-input-contact") || {}).value.trim();
      const applyUrl = (document.getElementById("job-input-applyurl") || {}).value.trim();
      const postedBy = (document.getElementById("job-input-poster") || {}).value.trim();
      const postedBatch = (document.getElementById("job-input-batch") || {}).value.trim();
      const description = (document.getElementById("job-input-desc") || {}).value.trim();

      if (!title || !company || !location || !postedBy) {
        notifyToast("⚠️ Please fill in Job Title, Company, Location, and Your Name.");
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Publish Job Opening';
        }
        return;
      }

      const jobId = `JOB-${CONFIG.code}-${String(Date.now()).slice(-6)}`;
      const profile = getCurrentMemberProfile();
      const uploadedUrls = [];
      for (const flyer of stagedFlyers) {
        const url = await uploadFlyerToGoogleDrive(flyer, postedBy, profile.alumnusId, jobId);
        if (url) uploadedUrls.push(url);
      }

      const newJob = {
        id: jobId,
        title,
        company,
        category,
        location,
        experience,
        qualification,
        eventDate,
        contact,
        applyUrl,
        description,
        imageUrl: uploadedUrls[0] || "",
        images: uploadedUrls,
        postedBy,
        postedBatch: postedBatch || CONFIG.shortName,
        postedDate: new Date().toISOString().split("T")[0],
        timestamp: getIstTimestamp(),
        benefitedCount: 1,
        comments: []
      };

      const list = getStoredJobs();
      list.unshift(newJob);
      saveStoredJobs(list);
      activeCategory = "all";
      renderJobsBoard();

      pushToCloud("recordJob", newJob);

      const form = document.getElementById("form-upload-job");
      if (form) form.reset();
      stagedFlyers = [];
      renderStagedPreviews();
      this.closeUploadModal();

      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Publish Job Opening';
      }

      notifyToast(`✅ Job opening "${title}" published to ${CONFIG.shortName} Jobs Board!`);
    },

    toggleBenefited: function (jobId) {
      const list = getStoredJobs();
      const job = list.find(j => j && j.id === jobId);
      if (!job) return;
      const map = getBenefitedMap();
      const already = !!map[jobId];
      const nextState = !already;
      setBenefitedLocal(jobId, nextState);
      job.benefitedCount = Math.max(0, (parseInt(job.benefitedCount, 10) || 0) + (nextState ? 1 : -1));
      saveStoredJobs(list);
      renderJobsBoard();
      if (nextState) {
        pushToCloud("upvoteJob", { id: jobId, benefitedCount: job.benefitedCount });
        notifyToast("👍 Marked as Benefited / Helpful!");
      }
    },

    submitComment: function (jobId, e) {
      if (e) e.preventDefault();
      const nameEl = document.getElementById(`job-comment-name-${jobId}`);
      const batchEl = document.getElementById(`job-comment-batch-${jobId}`);
      const outcomeEl = document.getElementById(`job-comment-outcome-${jobId}`);
      const textEl = document.getElementById(`job-comment-text-${jobId}`);

      const authorName = nameEl ? nameEl.value.trim() : "";
      const authorBatch = batchEl ? batchEl.value.trim() : "";
      const outcome = outcomeEl ? outcomeEl.value : "benefited";
      const comment = textEl ? textEl.value.trim() : "";

      if (!authorName || !comment) {
        notifyToast("⚠️ Please enter your name and comment.");
        return;
      }

      const list = getStoredJobs();
      const job = list.find(j => j && j.id === jobId);
      if (!job) return;

      const newComment = {
        id: `JCOM-${String(Date.now()).slice(-6)}`,
        jobId: jobId,
        authorName,
        authorBatch: authorBatch || CONFIG.shortName,
        outcome,
        comment,
        timestamp: getIstTimestamp()
      };

      if (!Array.isArray(job.comments)) job.comments = [];
      job.comments.push(newComment);
      if (outcome === "benefited" || outcome === "hired" || outcome === "shortlisted") {
        job.benefitedCount = (parseInt(job.benefitedCount, 10) || 0) + 1;
      }
      saveStoredJobs(list);
      renderJobsBoard();

      pushToCloud("recordJobComment", newComment);
      notifyToast(`💬 Thank you ${authorName}! Your comment has been posted.`);
    },

    deleteJob: function (jobId) {
      if (!confirm("Delete this job opening?")) return;
      addDeletedId(jobId);
      const filtered = getStoredJobs().filter(j => j && j.id !== jobId);
      saveStoredJobs(filtered);
      renderJobsBoard();
      pushToCloud("deleteJob", { id: jobId });
      notifyToast("🗑️ Job opening removed.");
    },

    deleteComment: function (jobId, commentId) {
      if (!confirm("Delete this comment?")) return;
      const list = getStoredJobs();
      const job = list.find(j => j && j.id === jobId);
      if (!job || !Array.isArray(job.comments)) return;
      job.comments = job.comments.filter(c => c && c.id !== commentId);
      saveStoredJobs(list);
      renderJobsBoard();
      pushToCloud("deleteJobComment", { id: commentId, jobId: jobId });
      notifyToast("🗑️ Comment removed.");
    },

    copyFeatureLink: function () {
      const url = getDirectFeatureUrl();
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
          notifyToast("🔗 Direct Jobs & Careers link copied: " + url);
        }).catch(() => prompt("Copy direct link:", url));
      } else {
        prompt("Copy direct link:", url);
      }
    },

    copyJobLink: function (jobId) {
      const url = getDirectFeatureUrl(jobId);
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
          notifyToast("🔗 Direct job link copied to clipboard!");
        }).catch(() => prompt("Copy job link:", url));
      } else {
        prompt("Copy job link:", url);
      }
    },

    shareFeatureWhatsApp: function () {
      const text = buildWhatsAppInviteText();
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    },

    shareJobWhatsApp: function (jobId) {
      const job = getStoredJobs().find(j => j && j.id === jobId);
      if (!job) return;
      const link = getDirectFeatureUrl(jobId);
      const msg =
        `💼 *${job.title}*\n` +
        `🏢 ${job.company || CONFIG.shortName}\n` +
        (job.location ? `📍 ${job.location}\n` : "") +
        (job.experience ? `⏳ Exp: ${job.experience}\n` : "") +
        (job.eventDate ? `📅 ${job.eventDate}\n` : "") +
        `\nView full flyer & post comments on ${CONFIG.shortName}:\n🔗 ${link}`;
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    },

    openLightbox: function (jobId, idx = 0) {
      injectModals();
      const job = getStoredJobs().find(j => j && j.id === jobId);
      if (!job) return;
      const photos = getCardMediaList(job);
      if (!photos.length) return;
      lightboxState = { jobId, index: idx };
      const img = document.getElementById("job-lightbox-img");
      const titleEl = document.getElementById("job-lightbox-title");
      const dlEl = document.getElementById("job-lightbox-download");
      const src = photos[idx] || photos[0];
      if (img) img.src = src;
      if (titleEl) titleEl.textContent = job.title || "Job Flyer";
      if (dlEl) {
        dlEl.href = src;
        dlEl.download = `${(job.id || "job-flyer").toLowerCase()}.jpg`;
      }
      const modal = document.getElementById("modal-job-lightbox");
      if (modal) modal.classList.add("is-open");
    },

    closeLightbox: function () {
      const modal = document.getElementById("modal-job-lightbox");
      if (modal) modal.classList.remove("is-open");
    }
  };

  function isJobsHash(hashStr) {
    const clean = (hashStr || window.location.hash || "").replace("#", "").trim().split("?")[0].toLowerCase();
    return clean === "jobs" || clean === "careers" || clean === "job-board" || clean === "opportunities";
  }

  function forceShowJobsSection() {
    const jobsSec = document.getElementById("jobs");
    if (!jobsSec) return;

    const allSections = document.querySelectorAll(".hero-section, .purpose-banner, .heritage-section, section.section[id]");
    allSections.forEach(el => {
      if (el.id === "jobs") {
        el.classList.remove("app-section-hidden", "is-mobile-collapsed");
        el.classList.add("app-section-active");
        el.style.setProperty("display", "block", "important");
      } else {
        el.classList.remove("app-section-active");
        el.classList.add("app-section-hidden");
        el.style.setProperty("display", "none", "important");
      }
    });

    document.querySelectorAll(".swiggy-tab:not(.swiggy-tab-menu)").forEach(t => {
      const sec = t.getAttribute("data-section") || (t.getAttribute("href") || "").replace("#", "");
      const match = sec === "jobs";
      t.classList.toggle("active", match);
      t.setAttribute("aria-selected", match ? "true" : "false");
    });

    const root = document.getElementById("jobs-board-root");
    if (root && !root.innerHTML.trim()) {
      renderJobsBoard();
    }
  }

  function ensureJobsRouteVisibility() {
    if (!isJobsHash()) return;
    const jobsSec = document.getElementById("jobs");
    if (!jobsSec) return;
    const isHidden = jobsSec.classList.contains("app-section-hidden") || window.getComputedStyle(jobsSec).display === "none";
    if (isHidden) {
      forceShowJobsSection();
    }
    const root = document.getElementById("jobs-board-root");
    if (root && !root.innerHTML.trim()) {
      renderJobsBoard();
    }
    highlightDeepLinkedJob();
  }

  window.openJobsBoardSection = function (e) {
    if (e) e.preventDefault();
    if (typeof showSingleSection === "function") {
      showSingleSection("jobs");
    }
    setTimeout(forceShowJobsSection, 30);
    if (window.location.hash !== "#jobs" && window.history && window.history.replaceState) {
      window.history.replaceState(null, null, "#jobs");
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      window.ALUMNI_JOBS_BOARD.init();
      setTimeout(ensureJobsRouteVisibility, 60);
      setTimeout(ensureJobsRouteVisibility, 300);
    });
  } else {
    window.ALUMNI_JOBS_BOARD.init();
    setTimeout(ensureJobsRouteVisibility, 60);
  }
  window.addEventListener("load", () => setTimeout(ensureJobsRouteVisibility, 80));
  window.addEventListener("hashchange", () => {
    ensureJobsRouteVisibility();
    highlightDeepLinkedJob();
  });
})();
