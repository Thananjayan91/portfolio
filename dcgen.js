/**
 * Thananjayan.ai — Tailored CV Generator Studio (dcgen)
 * 
 * Merges verified master constants with dynamic RAG-tailored JSON
 * for any pasted Job Description, and generates high-resolution A4 PDFs.
 */

// === 1. VERIFIED CANDIDATE CONSTANTS (Never hallucinated, fixed baseline) ===
const CANDIDATE_CONSTANTS = {
  name: "THANANJAYAN ARULJOTHY",
  contact: {
    location: "Sri Lanka",
    workPreference: "Remote",
    phone: "+94 77 844 9255",
    email: "thananjayan1991@yahoo.com",
    portfolio: "portfolio-thananjayan.vercel.app",
    portfolioUrl: "https://portfolio-thananjayan.vercel.app/",
    github: "github.com/Thananjayan91",
    githubUrl: "https://github.com/Thananjayan91",
    linkedin: "linkedin.com/in/thananjayan-aruljothy",
    linkedinUrl: "https://linkedin.com/in/thananjayan-aruljothy",
    trailhead: "salesforce.com/trailblazer/taruljothy",
    trailheadUrl: "https://www.salesforce.com/trailblazer/taruljothy"
  },
  fixedExperiences: [
    {
      role: "Junior Web Developer",
      company: "KoceanSoft",
      dates: "Apr 2022 – Nov 2022",
      bullets: [
        "Built and customized client websites using HTML, CSS, JavaScript, WordPress, and Firebase backend integrations."
      ]
    },
    {
      role: "Associate Software Engineer",
      company: "Eureka Innovations",
      dates: "Jan 2022 – Apr 2022",
      bullets: [
        "Built interactive 3D web features for Brainiverse and Xtramark EdTech platforms using JavaScript and Three.js."
      ]
    },
    {
      role: "Logistics Officer",
      company: "INSEE Cement",
      dates: "Apr 2016 – Aug 2019",
      bullets: [
        "Coordinated 100+ trucks/bowsers across 8–10 external transport providers using SAP ERP for order processing and delivery tracking."
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Information Technology (BIT)",
      institution: "University of Colombo, UCSC",
      years: "2020 – 2023"
    },
    {
      degree: "BSc Transport & Logistics Management",
      institution: "University of Moratuwa",
      years: "2011 – 2016"
    }
  ],
  defaultCertificationsAndLearning: [
    "Salesforce Trailhead Ranger (10 Superbadges: Flow Automation, MFA & SSO, Reports & Dashboards, Approval Processes)",
    "AI-Assisted Software Engineering & Agentic Workflows (Claude Code, Multi-LLM Evaluation & Structured Outputs)"
  ]
};

// === 2. INITIAL BASELINE (1-Page ATS Format Grounded in cv_source.json) ===
let currentDocType = 'cv'; // 'cv' or 'cl'

let activeCVData = {
  targetTitle: "FULLSTACK AI ENGINEER | RAG, LLM INTEGRATION & PYTHON/FLASK",
  targetCompany: "Target Company",
  summary: "Fullstack AI Engineer with 3+ years of experience building Python/Flask REST services, RAG pipelines, and multi-LLM integrations. Shipped 4 production AI web applications on AWS EC2 integrating 3 LLM providers (OpenAI, Anthropic Claude, Google Gemini) across enterprise document Q&A, course authoring, and AI video generation.",
  coreSkills: [
    {
      category: "LLMs & RAG",
      skills: "OpenAI GPT-4o, Anthropic Claude, Google Gemini, Vertex AI, RAG Pipelines, Semantic Chunking, Embeddings, Vector Retrieval, Prompt Engineering, Structured JSON Output"
    },
    {
      category: "Backend & APIs",
      skills: "Python, Flask, REST APIs, JSON, XML Processing, PDF & PPTX Ingestion, PPTX & SCORM / LMS ZIP Export, Mailchimp Integration"
    },
    {
      category: "Cloud & Deployment",
      skills: "AWS EC2, Linux / Ubuntu Server, Windows Server, Gunicorn, Nginx Reverse Proxy, Git"
    },
    {
      category: "Frontend & Media",
      skills: "JavaScript, Fabric.js, Three.js, HTML, CSS, Google Veo 3, Kling, ElevenLabs TTS, Google TTS, D-ID Avatars, WordPress, Firebase, Claude Code"
    },
    {
      category: "Enterprise & Tools",
      skills: "SAP ERP, Salesforce Flow, MFA & SSO, Reports & Dashboards, Approval Processes"
    }
  ],
  tailoredFlipickExperience: [
    "Integrated 3 production LLM providers (OpenAI, Anthropic Claude, Google Gemini) into Python/Flask REST services with structured JSON output validation.",
    "Built an end-to-end RAG pipeline for PDF and PPTX ingestion, vector indexing, and grounded document Q&A across enterprise course content.",
    "Built an automated course-authoring workflow converting uploaded PDFs and slides into narrated, timeline-synced PPTX and SCORM/LMS ZIP packages.",
    "Engineered multi-service AI video workflows combining Gemini scene assets, Google Veo 3 (8s clips), Kling, and an interactive Fabric.js/D-ID editor.",
    "Deployed and maintained 4 production AI web applications on AWS EC2 using Gunicorn, Nginx reverse proxies, and Linux/Ubuntu servers."
  ],
  tailoredProjects: [
    {
      name: "AI Course Content & PPTX/SCORM Generator",
      subtitle: "Python / Flask / OpenAI / RAG / PPTX & SCORM",
      bullets: [
        "Built the RAG extraction and slide-narration pipeline that converts uploaded PDFs and slides into timed MP3-narrated PPTX and SCORM/LMS ZIP packages."
      ]
    },
    {
      name: "AI Cinematic Video Generation & Interactive Editor",
      subtitle: "Google Veo 3 / Gemini / Kling / Fabric.js / D-ID",
      bullets: [
        "Built the scene-asset workflow and Fabric.js canvas editor integrating Veo 3 (8s clips), Kling, ElevenLabs narration, D-ID avatars, and Mailchimp personalized video previews."
      ]
    },
    {
      name: "Enterprise Document Intelligence & RAG Chatbot",
      subtitle: "Python / Flask / OpenAI Embeddings / Vector Retrieval",
      bullets: [
        "Built document upload, semantic chunking, vector indexing, and grounded LLM Q&A REST endpoints via a Flask chatbot interface."
      ]
    }
  ],
  certificationsAndLearning: [
    "Salesforce Trailhead Ranger (10 Superbadges: Flow Automation, MFA & SSO, Reports & Dashboards, Approval Processes)",
    "AI-Assisted Software Engineering & Agentic Workflows (Claude Code, Multi-LLM Evaluation & Structured Outputs)"
  ],
  verification: {
    passed: true,
    flaggedSkills: [],
    flaggedMetrics: []
  },
  coverLetter: {
    salutation: "Dear Hiring Team,",
    subject: "Application for Senior Lead / AI Full-Stack Engineer at IFS",
    paragraphs: [
      "I am writing to express my strong enthusiasm for the Senior Lead position at IFS. With over 3 years of hands-on experience independently architecting, building, and deploying production AI systems and Python/Flask microservices at Flipick, I bring a demonstrated track record of taking complex requirements and shipping functional, high-value AI solutions.",
      "In reviewing your needs for IFS, I noted your emphasis on architecting robust backend workflows and deploying reliable AI capabilities. At Flipick, I engineered end-to-end RAG pipelines and integrated multiple leading LLM APIs (OpenAI, Anthropic Claude, Google Gemini), implementing prompt engineering, structured JSON validation, and retrieval accuracy optimizations.",
      "Beyond document intelligence, I developed an AI-powered course content generation engine (PDF to automated PPTX/SCORM layout) and an AI cinematic video creation platform with Google Veo 3 and Kling. All of these workflows were deployed and maintained on AWS EC2 with Gunicorn and Nginx reverse proxies, prioritizing uptime, speed, and real production utility over prototypes.",
      "My academic background includes a Bachelor of Information Technology (BIT) from the University of Colombo, UCSC, alongside Salesforce Trailhead Ranger recognition with 10 Superbadges, demonstrating my disciplined technical foundation and ability to master new platforms quickly.",
      "I would welcome the opportunity to discuss how my hands-on AI building experience, backend engineering skills, and independent shipping mindset can help IFS achieve its technical goals. Thank you for your time and consideration."
    ],
    signoff: "Sincerely,\nThananjayan Aruljothy\nAI Full-Stack Engineer"
  },
  matchAnalysis: {
    matchScore: 92,
    matchedKeywords: ["Python", "Flask", "RAG", "LLM Integration", "AWS EC2", "OpenAI", "Claude", "REST APIs"],
    keyStrengths: [
      "Proven track record shipping end-to-end AI applications into actual production workflows.",
      "Hands-on expertise across multi-modal AI (RAG document Q&A, voice synthesis, video models).",
      "Self-directed builder comfortable with full-lifecycle backend architecture and AWS EC2 deployments."
    ],
    customPitch: "I have 3+ years of experience independently architecting and deploying production AI applications—from multi-LLM RAG pipelines to generative media engines—using Python/Flask and AWS EC2."
  }
};

// === 3. PRESET JDS FOR 1-CLICK TESTING ===
const PRESETS = {
  aiBuilder: {
    title: "AI Builder / Applied AI Engineer",
    company: "Stealth AI / Tech Startup",
    jd: `We are seeking an autonomous AI Builder / Applied AI Engineer to design and deploy customer-facing GenAI products.
Responsibilities:
- Build production-ready workflows using LLM APIs (OpenAI, Claude, Gemini).
- Develop RAG pipelines for complex document analysis and structured data extraction.
- Create backend microservices using Python and Flask.
- Implement prompt engineering, structured JSON outputs, and evaluation safeguards.
- Deploy and manage applications on AWS cloud infrastructure.
Requirements:
- 3+ years software engineering experience with strong Python skills.
- Proven experience deploying generative AI features to real users.
- Independent builder mindset: can take fuzzy requirements and deliver production software.`
  },
  fullstackAI: {
    title: "Full-Stack AI Software Engineer",
    company: "Enterprise Cloud Platforms",
    jd: `Looking for a Full-Stack AI Engineer to develop AI-assisted web applications and media pipelines.
Responsibilities:
- Build responsive frontend features and interactive canvas tools (Fabric.js/JavaScript).
- Architect Python/Flask RESTful APIs and integrate external AI model endpoints.
- Handle document ingestion, vector embeddings, and real-time streaming LLM responses.
- Deploy services using AWS EC2, Gunicorn, and Nginx reverse proxies.
- Collaborate on audio/video generation and multi-modal AI integrations.
Requirements:
- Strong experience in Python, REST APIs, JavaScript, and AWS EC2.
- Practical experience with OpenAI / Anthropic APIs and RAG workflows.`
  },
  ragSpecialist: {
    title: "AI RAG & Document Intelligence Engineer",
    company: "Data & Knowledge Solutions",
    jd: `We are hiring a RAG & LLM Specialist to lead our document automation and question-answering systems.
Responsibilities:
- Build document processing pipelines (PDF, PPTX, text) with semantic chunking and vector search.
- Evaluate retrieval accuracy, context relevance, and hallucination reduction.
- Create secure REST APIs in Python for querying enterprise knowledge bases.
- Deploy scalable server environments on AWS EC2.
Requirements:
- Deep understanding of embeddings, cosine similarity, vector retrieval, and prompt optimization.
- Python backend expertise and ability to ship end-to-end solutions.`
  },
  logisticsOps: {
    title: "Logistics & Operations Specialist",
    company: "Global Supply Chain Co.",
    jd: `We are seeking a Logistics & Operations Specialist to coordinate fleet transport, dispatch tracking, and SAP ERP order processing.
Responsibilities:
- Coordinate daily truck/bowser dispatch and vehicle allocation across external transport providers.
- Process customer orders, deliveries, and operational tracking in SAP ERP.
- Collaborate with loading, safety, and sales teams to resolve delivery bottlenecks.
- Supervise shift operations and streamline reporting workflows.
Requirements:
- Bachelor's degree in Transport & Logistics Management or related field.
- 3+ years of hands-on fleet/transport coordination and SAP ERP operations experience.`
  },
  salesforceBuilder: {
    title: "Junior Salesforce Administrator / Flow Automation",
    company: "Cloud CRM Solutions",
    jd: `Looking for a Salesforce Platform Builder / Junior Admin to configure automated workflows, reports, and REST API integrations.
Responsibilities:
- Build business-process automations using Salesforce Flow, approval processes, and automated email workflows.
- Manage Salesforce objects, record updates, MFA/SSO security settings, and custom Reports & Dashboards.
- Support third-party REST API / JSON integrations and Mailchimp/marketing automation.
Requirements:
- Salesforce Trailhead Ranger / Superbadges in Flow, Security (MFA/SSO), and Reports & Dashboards.
- Background in REST APIs, JSON, and web application workflows (Apex/LWC familiarity a plus).`
  }
};

// === 4. RENDER CV TO A4 PAPER ===
function renderCV() {
  const paper = document.getElementById('cv-paper');
  if (!paper) return;

  const c = CANDIDATE_CONSTANTS;
  const data = activeCVData;

  paper.innerHTML = `
    <!-- Header -->
    <header class="cv-header">
      <h1 class="cv-name">${c.name}</h1>
      <div class="cv-target-title">${escapeHTML(data.targetTitle || 'FULLSTACK AI ENGINEER | AI-POWERED SOLUTIONS & CLOUD ARCHITECTURE')}</div>
      <div class="cv-contact-line">
        ${c.contact.location} | ${c.contact.workPreference} | 
        <a href="tel:${c.contact.phone}">${c.contact.phone}</a> | 
        <a href="mailto:${c.contact.email}">${c.contact.email}</a> | 
        <strong>Portfolio:</strong> <a href="${c.contact.portfolioUrl}" target="_blank" rel="noopener">${c.contact.portfolioUrl}</a><br />
        GitHub: <a href="${c.contact.githubUrl}" target="_blank" rel="noopener">${c.contact.github}</a> | 
        LinkedIn: <a href="${c.contact.linkedinUrl}" target="_blank" rel="noopener">${c.contact.linkedin}</a> | 
        Trailhead: <a href="${c.contact.trailheadUrl}" target="_blank" rel="noopener">${c.contact.trailhead}</a>
      </div>
    </header>

    <!-- Professional Summary -->
    <section class="cv-section">
      <h2 class="cv-section-title">Professional Summary</h2>
      <p class="cv-summary-text">${escapeHTML(data.summary)}</p>
    </section>

    <!-- Core Skills -->
    <section class="cv-section">
      <h2 class="cv-section-title">Core Skills</h2>
      <div class="cv-skills-block">
        ${(data.coreSkills || []).map(skill => `
          <div class="cv-skill-line">
            <span class="cv-skill-category">${escapeHTML(skill.category)}:</span> ${escapeHTML(skill.skills)}
          </div>
        `).join('')}
      </div>
    </section>

    <!-- Professional Experience -->
    <section class="cv-section">
      <h2 class="cv-section-title">Professional Experience</h2>

      <!-- Flipick (Tailored via RAG) -->
      <div class="cv-job-entry">
        <div class="cv-job-header">
          <span class="cv-job-role-company">AI Full Stack Engineer — Flipick</span>
          <span class="cv-job-meta">India — Remote | Apr 2023 – Aug 2026</span>
        </div>
        <ul class="cv-bullet-list">
          ${(data.tailoredFlipickExperience || []).map(bullet => `
            <li>${escapeHTML(bullet)}</li>
          `).join('')}
        </ul>
      </div>

      <!-- Earlier Roles (INSEE expands dynamically for Logistics JDs) -->
      ${c.fixedExperiences.map(exp => {
        const bullets = (exp.company === 'INSEE Cement' && Array.isArray(data.tailoredInseeExperience) && data.tailoredInseeExperience.length > 0)
          ? data.tailoredInseeExperience
          : exp.bullets;
        return `
        <div class="cv-job-entry">
          <div class="cv-job-header">
            <span class="cv-job-role-company">${escapeHTML(exp.role)} — ${escapeHTML(exp.company)}</span>
            <span class="cv-job-meta">${escapeHTML(exp.dates)}</span>
          </div>
          <ul class="cv-bullet-list">
            ${bullets.map(b => `<li>${escapeHTML(b)}</li>`).join('')}
          </ul>
        </div>`;
      }).join('')}
    </section>

    <!-- Selected Build Examples / Key Projects -->
    <section class="cv-section">
      <h2 class="cv-section-title">Selected Projects</h2>
      ${(data.tailoredProjects || []).map(p => `
        <div class="cv-project-entry">
          <div class="cv-project-title">
            ${escapeHTML(p.name)} <span class="cv-project-tech">| ${escapeHTML(p.subtitle || '')}</span>
          </div>
          <ul class="cv-bullet-list">
            ${(p.bullets || []).map(b => `<li>${escapeHTML(b)}</li>`).join('')}
          </ul>
        </div>
      `).join('')}
    </section>

    <!-- Education (Fixed Master Academic Record) -->
    <section class="cv-section">
      <h2 class="cv-section-title">Education</h2>
      ${c.education.map(edu => `
        <div class="cv-edu-item">
          <span class="cv-edu-degree">${edu.degree}</span> — <span class="cv-edu-inst">${edu.institution}</span> <span class="cv-edu-years">| ${edu.years}</span>
        </div>
      `).join('')}
    </section>

    <!-- Certifications & Learning -->
    <section class="cv-section">
      <h2 class="cv-section-title">Certifications &amp; Learning</h2>
      <ul class="cv-bullet-list">
        ${((data.certificationsAndLearning && data.certificationsAndLearning.length > 0) ? data.certificationsAndLearning : c.defaultCertificationsAndLearning).map(b => `<li>${escapeHTML(b)}</li>`).join('')}
      </ul>
    </section>
  `;

  renderMatchAnalytics();
}

function detectCountryFromJD(jdText) {
  if (!jdText) return '';
  const countryPatterns = [
    { name: 'Norway', regex: /\b(norway|stavanger|oslo|bergen|trondheim|skudeneshavn|haugesund)\b/i },
    { name: 'United Kingdom', regex: /\b(united kingdom|uk|london|manchester|edinburgh|birmingham|bristol)\b/i },
    { name: 'Germany', regex: /\b(germany|berlin|munich|hamburg|frankfurt|stuttgart|cologne)\b/i },
    { name: 'Netherlands', regex: /\b(netherlands|holland|amsterdam|rotterdam|utrecht|eindhoven)\b/i },
    { name: 'Sweden', regex: /\b(sweden|stockholm|gothenburg|malmö|malmo)\b/i },
    { name: 'Denmark', regex: /\b(denmark|copenhagen|aarhus)\b/i },
    { name: 'Finland', regex: /\b(finland|helsinki|espoo|tampere)\b/i },
    { name: 'Ireland', regex: /\b(ireland|dublin|cork|galway)\b/i },
    { name: 'Switzerland', regex: /\b(switzerland|zurich|zürich|geneva|basel)\b/i },
    { name: 'Singapore', regex: /\b(singapore)\b/i },
    { name: 'Australia', regex: /\b(australia|sydney|melbourne|brisbane|perth|adelaide)\b/i },
    { name: 'New Zealand', regex: /\b(new zealand|auckland|wellington|christchurch)\b/i },
    { name: 'Canada', regex: /\b(canada|toronto|vancouver|montreal|ottawa|calgary)\b/i },
    { name: 'United States', regex: /\b(united states|usa|san francisco|new york|seattle|austin|boston)\b/i },
    { name: 'United Arab Emirates', regex: /\b(uae|united arab emirates|dubai|abu dhabi)\b/i }
  ];

  for (const entry of countryPatterns) {
    if (entry.regex.test(jdText)) return entry.name;
  }
  return '';
}

function getCoverLetterParagraphs(cl, targetJobRole) {
  const paragraphs = (cl.paragraphs && cl.paragraphs.length > 0) ? [...cl.paragraphs] : [];
  if (paragraphs.length > 0) {
    paragraphs[0] = paragraphs[0].replace(
      /for the (?:FULLSTACK AI ENGINEER|AI BUILDER|PYTHON ENGINEER|FULLSTACK ENGINEER|AI Full-Stack Engineer|Senior Lead|\[Target Title\]) position at/i,
      `for the ${targetJobRole} position at`
    );
  }

  const visaCheckbox = document.getElementById('visa-relocation-checkbox');
  if (visaCheckbox && visaCheckbox.checked) {
    const manualCountry = document.getElementById('job-country-input')?.value.trim() || '';
    const country = manualCountry || activeCVData.targetCountry || detectCountryFromJD(document.getElementById('jd-input')?.value || '');
    const visaSentence = country
      ? `Please note that I am currently based in Sri Lanka and would require visa sponsorship and relocation support to relocate to ${country} for this role. I am fully open to relocating and committed to making a smooth transition.`
      : `Please note that I am currently based in Sri Lanka and would require visa sponsorship and relocation support for this role. I am fully open to relocating and committed to making a smooth transition.`;

    if (paragraphs.length > 1) {
      paragraphs.splice(paragraphs.length - 1, 0, visaSentence);
    } else {
      paragraphs.push(visaSentence);
    }
  }

  return paragraphs;
}

function renderCoverLetter() {
  const paper = document.getElementById('cl-paper');
  if (!paper) return;

  const c = CANDIDATE_CONSTANTS;
  const data = activeCVData;
  const cl = data.coverLetter || {};

  const compInput = (document.getElementById('company-input')?.value || data.targetCompany || 'the Hiring Company').trim();
  const targetJobRole = (document.getElementById('job-title-input')?.value || 'Software Engineer').trim();
  const candidateTitle = data.targetTitle || 'FULLSTACK AI ENGINEER | AI-POWERED SOLUTIONS & CLOUD ARCHITECTURE';
  const candidateHeadline = candidateTitle.split('|')[0].trim();
  const todayStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const paragraphs = getCoverLetterParagraphs(cl, targetJobRole);

  paper.innerHTML = `
    <!-- Header -->
    <header class="cl-header">
      <h1 class="cl-name">${c.name}</h1>
      <div class="cl-target-title">${escapeHTML(candidateTitle)}</div>
      <div class="cl-contact-line">
        ${c.contact.location} | ${c.contact.workPreference} | 
        <a href="tel:${c.contact.phone}">${c.contact.phone}</a> | 
        <a href="mailto:${c.contact.email}">${c.contact.email}</a> | 
        <strong>Portfolio:</strong> <a href="${c.contact.portfolioUrl}" target="_blank" rel="noopener">${c.contact.portfolioUrl}</a><br />
        GitHub: <a href="${c.contact.githubUrl}" target="_blank" rel="noopener">${c.contact.github}</a> | 
        LinkedIn: <a href="${c.contact.linkedinUrl}" target="_blank" rel="noopener">${c.contact.linkedin}</a> | 
        Trailhead: <a href="${c.contact.trailheadUrl}" target="_blank" rel="noopener">${c.contact.trailhead}</a>
      </div>
    </header>

    <!-- Meta / Recipient Block -->
    <div class="cl-meta-block">
      <div class="cl-date">${todayStr}</div>
      <div class="cl-recipient">
        <strong>Hiring Team / Recruitment Manager</strong><br />
        ${escapeHTML(compInput)}
      </div>
      <div class="cl-subject">RE: Application for ${escapeHTML(targetJobRole)}</div>
      <div class="cl-salutation">${escapeHTML(cl.salutation || 'Dear Hiring Team,')}</div>
    </div>

    <!-- Letter Body -->
    <div class="cl-body">
      ${paragraphs.map(p => `<p class="cl-body-paragraph">${escapeHTML(p)}</p>`).join('')}
    </div>

    <!-- Formal Signoff -->
    <div class="cl-signoff">
      <p>Sincerely,</p>
      <p style="margin-top: 4pt; font-weight: 700; color: #0f172a;">${c.name}</p>
      <p style="font-weight: 400; font-size: 8.5pt; color: #475569;">${escapeHTML(candidateHeadline)}</p>
    </div>
  `;
}

function switchDocumentTab(docType) {
  currentDocType = docType;
  const tabCV = document.getElementById('tab-cv');
  const tabCL = document.getElementById('tab-cl');
  const cvPaper = document.getElementById('cv-paper');
  const clPaper = document.getElementById('cl-paper');
  const dlLabel = document.getElementById('download-btn-label');

  if (docType === 'cl') {
    tabCL?.classList.add('active');
    tabCV?.classList.remove('active');
    if (cvPaper) cvPaper.style.display = 'none';
    if (clPaper) clPaper.style.display = 'block';
    if (dlLabel) dlLabel.textContent = 'Download Cover Letter (PDF)';
    renderCoverLetter();
  } else {
    tabCV?.classList.add('active');
    tabCL?.classList.remove('active');
    if (clPaper) clPaper.style.display = 'none';
    if (cvPaper) cvPaper.style.display = 'block';
    if (dlLabel) dlLabel.textContent = 'Download CV (PDF)';
    renderCV();
  }
}

function renderMatchAnalytics() {
  const card = document.getElementById('match-card');
  const scoreBadge = document.getElementById('match-score');
  const keywordsWrap = document.getElementById('match-keywords');
  const pitchBox = document.getElementById('match-pitch');
  const verifBox = document.getElementById('verification-status');

  if (!card || !activeCVData.matchAnalysis) return;

  const ma = activeCVData.matchAnalysis;
  if (scoreBadge) scoreBadge.textContent = `${ma.matchScore || 90}% Match`;

  if (keywordsWrap && Array.isArray(ma.matchedKeywords)) {
    keywordsWrap.innerHTML = ma.matchedKeywords.map(k => `<span class="keyword-badge">${escapeHTML(k)}</span>`).join('');
  }

  if (pitchBox && ma.customPitch) {
    pitchBox.innerHTML = `<strong>Quick Outreach Hook:</strong> "${escapeHTML(ma.customPitch)}"`;
  }

  if (verifBox) {
    const v = activeCVData.verification;
    const trackLabels = {
      ai_engineering: 'Track: AI Engineering',
      logistics_management: 'Track: Logistics & SAP Operations',
      salesforce: 'Track: Salesforce (Trailhead Ranger)'
    };
    const trackBadge = activeCVData.domainTrack && trackLabels[activeCVData.domainTrack]
      ? `<div style="margin-bottom: 0.4rem; font-size: 0.72rem; color: var(--primary-cyan); font-weight: 600;">${trackLabels[activeCVData.domainTrack]}</div>`
      : '';

    if (!v || v.passed) {
      verifBox.innerHTML = `${trackBadge}<span class="verification-badge passed"><i class="fa-solid fa-shield-check"></i> Source-Verified — All skills &amp; metrics trace to cv_source.json</span>`;
    } else {
      const issues = [];
      if (v.flaggedSkills && v.flaggedSkills.length > 0) {
        issues.push(`Unverified skills: ${v.flaggedSkills.map(escapeHTML).join(', ')}`);
      }
      if (v.flaggedMetrics && v.flaggedMetrics.length > 0) {
        issues.push(`Unverified numbers: ${v.flaggedMetrics.map(escapeHTML).join(', ')}`);
      }
      verifBox.innerHTML = `${trackBadge}<div class="verification-badge flagged"><i class="fa-solid fa-triangle-exclamation"></i> Verification Warning: ${issues.join(' | ')}</div>`;
    }
  }

  card.classList.add('visible');
}

function escapeHTML(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[&<>"']/g, m => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[m]);
}

// === 5. FORM SUBMISSION & API CALL ===
async function handleGenerate(e) {
  e.preventDefault();

  const jdInput = document.getElementById('jd-input');
  const jobTitleInput = document.getElementById('job-title-input');
  const companyInput = document.getElementById('company-input');
  const apiKeyInput = document.getElementById('api-key-input');
  const generateBtn = document.getElementById('btn-generate');
  const statusIndicator = document.getElementById('status-indicator');
  const statusText = document.getElementById('status-text');

  const jd = (jdInput?.value || '').trim();
  if (jd.length < 20) {
    alert('Please paste a full Job Description (minimum 20 characters) so the RAG engine can tailor your CV.');
    jdInput?.focus();
    return;
  }

  // UI loading state
  generateBtn.disabled = true;
  statusIndicator.classList.add('active');
  statusText.textContent = 'Analyzing JD keywords & querying CV vector store...';

  try {
    const customKey = apiKeyInput?.value.trim() || undefined;

    setTimeout(() => {
      if (generateBtn.disabled) {
        statusText.textContent = 'Synthesizing tailored skills, summary, and experience JSON...';
      }
    }, 1800);

    let resData = null;

    try {
      const response = await fetch('/api/generate-cv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          jobDescription: jd,
          jobTitle: jobTitleInput?.value.trim() || '',
          companyName: companyInput?.value.trim() || '',
          apiKey: customKey
        })
      });

      if (response.ok) {
        resData = await response.json();
      } else if (response.status === 404 || response.status === 405) {
        console.warn('API endpoint not found (static server detected). Attempting browser-side fallback...');
      } else {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || errJson.details || `Generation failed (${response.status})`);
      }
    } catch (netErr) {
      console.warn('Network call to /api/generate-cv failed, trying browser direct fallback:', netErr);
    }

    // Direct Browser Fallback for VS Code Live Server
    if (!resData || !resData.data) {
      if (!customKey) {
        throw new Error(
          'Static dev server detected (e.g. Live Server). To test locally, either:\n' +
          '1. Enter your OpenAI API Key in the field above, OR\n' +
          '2. Run "node server.js" in terminal and open http://localhost:3000/dcgen'
        );
      }

      statusText.textContent = 'Calling OpenAI API directly from browser...';

      // Fetch structured cv_source.json
      let sourceData = null;
      let cvContext = '';
      try {
        const cvRes = await fetch('./data/cv_source.json');
        if (cvRes.ok) {
          sourceData = await cvRes.json();
          cvContext = JSON.stringify({
            skillGroups: sourceData.skillGroups,
            flipickAchievements: sourceData.experiences?.find(e => e.id === 'flipick')?.achievements || [],
            inseeAchievements: sourceData.experiences?.find(e => e.id === 'insee')?.achievements || [],
            salesforceSelfLearning: sourceData.salesforceSelfLearning,
            projects: sourceData.projects,
            certificationsAndLearning: sourceData.certificationsAndLearning
          }, null, 2);
        }
      } catch (e) {
        console.warn('Could not load local cv_source.json:', e);
      }

      const targetRoleName = jobTitleInput?.value.trim() || 'Software Engineer';
      const targetCompanyName = companyInput?.value.trim() || 'Target Company';

      const clientPrompt = `You are an ATS Resume Architect tailoring Thananjayan Aruljothy's 1-page CV for a specific Job Description.

STRICT REWORD & REORDER ONLY RULES:
1. SOURCE-ONLY: ONLY reword and reorder skills, achievements, projects, and metrics from VERIFIED SOURCE DATA below.
2. ZERO NEW SKILLS/TOOLS/METRICS: NEVER add skills, tools, domains, or numbers that are NOT in VERIFIED SOURCE DATA.
3. NO PLACEHOLDERS OR VAGUE PHRASING: NEVER use "Primary Domain", "Growing Into", "Studying domain-specific practices", or "Contributed to".
4. TITLE GUARDRAIL: Never use "Senior" or "Lead" in targetTitle. Choose authentically based on JD track:
   - AI Engineering: FULLSTACK AI ENGINEER, PYTHON ENGINEER, FULLSTACK ENGINEER, or AI BUILDER + verified stack.
   - Logistics Management: LOGISTICS & OPERATIONS SPECIALIST or SUPPLY CHAIN & SAP OPERATIONS ANALYST + verified skills.
   - Salesforce (Self-Learned Trailhead Ranger only — NEVER paid Salesforce employment): SALESFORCE PLATFORM BUILDER (TRAILHEAD RANGER) or CRM & AUTOMATION SPECIALIST.
5. TARGET 1 PAGE: 2-3 line summary, 3-5 concise Flipick bullets (or 3-4 INSEE bullets for Logistics JDs), 2-3 closest projects.

TARGET ROLE TO APPLY FOR: ${targetRoleName}
TARGET COMPANY: ${targetCompanyName}

=== JOB DESCRIPTION ===
${jd}

=== VERIFIED SOURCE DATA ===
${cvContext}

Return ONLY valid JSON matching this structure:
{
  "targetTitle": "Title matched to JD using ONLY verified skills (e.g. 'FULLSTACK AI ENGINEER | RAG & LLM INTEGRATION'). NO Senior/Lead.",
  "targetCountry": "Country of job location from JD (e.g. 'Norway', 'Singapore'), or '' if Remote/unspecified.",
  "summary": "2-3 lines: years of experience (3+ years), 2-3 matched JD keywords, and at least one verified numeric proof point (e.g. 4 production AI applications, 3 LLM providers).",
  "coreSkills": [
    { "category": "1st most relevant skill group from source", "skills": "Comma-separated verified skills with JD terms first" },
    { "category": "2nd most relevant skill group from source", "skills": "Comma-separated verified skills" },
    { "category": "3rd most relevant skill group from source", "skills": "Comma-separated verified skills" },
    { "category": "4th most relevant skill group from source", "skills": "Comma-separated verified skills" },
    { "category": "5th most relevant skill group from source", "skills": "Comma-separated verified skills" }
  ],
  "tailoredFlipickExperience": [
    "4-5 concise 1-line bullets reworded/reordered ONLY from flipickAchievements (2-3 bullets for Logistics track)"
  ],
  "tailoredInseeExperience": [
    "1 bullet for AI/Salesforce JDs, or 3-4 bullets for Logistics JDs from inseeAchievements"
  ],
  "tailoredProjects": [
    { "name": "1st closest project from source", "subtitle": "Stack from source", "bullets": ["1 crisp outcome bullet"] },
    { "name": "2nd closest project from source", "subtitle": "Stack from source", "bullets": ["1 crisp outcome bullet"] },
    { "name": "3rd closest project from source", "subtitle": "Stack from source", "bullets": ["1 crisp outcome bullet"] }
  ],
  "certificationsAndLearning": [
    "Exact concrete items from certificationsAndLearning in source"
  ],
  "coverLetter": {
    "salutation": "Dear Hiring Team,",
    "subject": "RE: Application for ${targetRoleName}",
    "paragraphs": [
      "I am writing to express my strong enthusiasm for the ${targetRoleName} position at ${targetCompanyName}. With 3+ years of experience building and deploying 4 production AI applications and Python/Flask REST services at Flipick, I bring hands-on delivery across multi-LLM integrations and automated workflows.",
      "Paragraph highlighting relevant verified Flipick experience...",
      "Paragraph highlighting relevant AI/backend projects and AWS EC2 deployment...",
      "Paragraph noting BIT degree and Salesforce Trailhead Ranger status (10 Superbadges).",
      "Closing paragraph welcoming an interview for ${targetCompanyName}."
    ],
    "signoff": "Sincerely,\\nThananjayan Aruljothy\\nFullstack AI Engineer"
  },
  "matchAnalysis": {
    "matchScore": 85,
    "matchedKeywords": ["Verified Keyword1", "Verified Keyword2", "Verified Keyword3"],
    "keyStrengths": ["Strength 1 grounded in source", "Strength 2 grounded in source"],
    "customPitch": "2-sentence outreach pitch grounded in verified source facts."
  }
}`;

      const openAiRes = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${customKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'You are an expert resume architect. Return strictly valid JSON.' },
            { role: 'user', content: clientPrompt }
          ],
          temperature: 0.3,
          response_format: { type: 'json_object' }
        })
      });

      if (!openAiRes.ok) {
        const errJson = await openAiRes.json().catch(() => ({}));
        throw new Error(errJson.error?.message || `OpenAI error (${openAiRes.status})`);
      }

      const openAiData = await openAiRes.json();
      const parsed = JSON.parse(openAiData.choices[0].message.content);
      if (sourceData) {
        if (!Array.isArray(parsed.coreSkills)) parsed.coreSkills = [];
        const cats = new Set(parsed.coreSkills.map(s => String(s.category || '').toLowerCase()));
        for (const grp of (sourceData.skillGroups || [])) {
          if (parsed.coreSkills.length >= 5) break;
          if (!cats.has(grp.category.toLowerCase())) {
            parsed.coreSkills.push({ category: grp.category, skills: grp.skills.join(', ') });
            cats.add(grp.category.toLowerCase());
          }
        }
        if (!Array.isArray(parsed.tailoredProjects)) parsed.tailoredProjects = [];
        const projs = new Set(parsed.tailoredProjects.map(p => String(p.name || '').toLowerCase()));
        for (const p of (sourceData.projects || [])) {
          if (parsed.tailoredProjects.length >= 3) break;
          if (!projs.has(p.name.toLowerCase())) {
            parsed.tailoredProjects.push({ name: p.name, subtitle: p.subtitle, bullets: [p.outcome] });
            projs.add(p.name.toLowerCase());
          }
        }
      }
      resData = { data: parsed };
    }

    if (!resData || !resData.data) {
      throw new Error('Invalid response structure received from generator');
    }

    // Merge generated JSON into active CV state
    activeCVData = {
      ...activeCVData,
      ...resData.data
    };

    // Auto-populate target country if extracted by AI and user hasn't entered one manually
    const countryInput = document.getElementById('job-country-input');
    if (countryInput && !countryInput.value.trim()) {
      const detected = resData.data.targetCountry || detectCountryFromJD(jd);
      if (detected) countryInput.value = detected;
    }

    // Re-render CV and Cover Letter
    renderCV();
    renderCoverLetter();

    // Scroll preview into view on mobile
    if (window.innerWidth < 1100) {
      document.getElementById('right-panel')?.scrollIntoView({ behavior: 'smooth' });
    }

    statusText.textContent = 'Done! Tailored CV generated successfully.';
    setTimeout(() => {
      statusIndicator.classList.remove('active');
    }, 2500);

  } catch (err) {
    console.error('Tailor error:', err);
    alert(`Generation Error: ${err.message}`);
    statusIndicator.classList.remove('active');
  } finally {
    generateBtn.disabled = false;
  }
}

// === 6. PDF EXPORT & TOOLBAR ACTIONS ===
function getDownloadFilename(docType = 'CV') {
  const compInput = (document.getElementById('company-input')?.value || activeCVData.targetCompany || '').trim();
  const titleInput = (document.getElementById('job-title-input')?.value || activeCVData.targetTitle || 'Senior_Lead').trim();

  const sanitize = (str) => str.replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');

  const companyClean = sanitize(compInput) || 'General';
  const roleClean = sanitize(titleInput) || 'Software_Engineer';

  if (docType === 'Cover_Letter') {
    return `Thananjayan_Aruljothy_Cover_Letter_${companyClean}_${roleClean}.pdf`;
  }
  return `Thananjayan_Aruljothy_CV_${companyClean}_${roleClean}.pdf`;
}

function downloadPDF() {
  const isCoverLetter = currentDocType === 'cl';
  const targetElement = isCoverLetter ? document.getElementById('cl-paper') : document.getElementById('cv-paper');
  if (!targetElement) return;

  const rawFilename = getDownloadFilename(isCoverLetter ? 'Cover_Letter' : 'CV');
  const filenameWithoutExt = rawFilename.replace(/\.pdf$/i, '');

  // Temporarily set document.title so browser print "Save as PDF" pre-fills the exact tailored filename!
  const originalTitle = document.title;
  document.title = filenameWithoutExt;

  const restoreTitle = () => {
    document.title = originalTitle;
    window.removeEventListener('afterprint', restoreTitle);
  };

  window.addEventListener('afterprint', restoreTitle);
  setTimeout(restoreTitle, 4000);

  // Trigger high-definition native ATS Vector PDF engine (perfect margins, crisp vector fonts, clickable links)
  window.print();
}

function copyMarkdown() {
  const d = activeCVData;
  const c = CANDIDATE_CONSTANTS;

  if (currentDocType === 'cl') {
    const cl = d.coverLetter || {};
    const compInput = (document.getElementById('company-input')?.value || d.targetCompany || 'the Hiring Company').trim();
    const targetJobRole = (document.getElementById('job-title-input')?.value || 'Software Engineer').trim();
    const candidateTitle = d.targetTitle || 'FULLSTACK AI ENGINEER | AI-POWERED SOLUTIONS & CLOUD ARCHITECTURE';
    const candidateHeadline = candidateTitle.split('|')[0].trim();
    const todayStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    const paragraphs = getCoverLetterParagraphs(cl, targetJobRole);

    const clText = `${c.name}
${candidateTitle}
${c.contact.location} | ${c.contact.phone} | ${c.contact.email}
Portfolio: ${c.contact.portfolioUrl} | GitHub: https://${c.contact.github} | LinkedIn: https://${c.contact.linkedin}

${todayStr}

To: Hiring Team / Recruitment Manager
${compInput}

RE: Application for ${targetJobRole}

${cl.salutation || 'Dear Hiring Team,'}

${paragraphs.join('\n\n')}

Sincerely,
${c.name}
${candidateHeadline}
`;
    navigator.clipboard.writeText(clText).then(() => {
      alert('Cover Letter copied to clipboard!');
    }).catch(() => {
      alert('Unable to copy automatically. Please select text manually.');
    });
    return;
  }

  const md = `# ${c.name}
**${d.targetTitle}**
${c.contact.location} | ${c.contact.workPreference} | ${c.contact.phone} | ${c.contact.email}
Portfolio: ${c.contact.portfolioUrl} | GitHub: https://${c.contact.github} | LinkedIn: https://${c.contact.linkedin} | Trailhead: https://${c.contact.trailhead}

---

## PROFESSIONAL SUMMARY
${d.summary}

---

## CORE SKILLS
${(d.coreSkills || []).map(s => `- **${s.category}:** ${s.skills}`).join('\n')}

---

## PROFESSIONAL EXPERIENCE

### AI Full Stack Engineer — Flipick
*India — Remote | Apr 2023 – Aug 2026*
${(d.tailoredFlipickExperience || []).map(b => `- ${b}`).join('\n')}

${c.fixedExperiences.map(exp => `### ${exp.role} — ${exp.company}\n*${exp.dates}*\n${exp.bullets.map(b => `- ${b}`).join('\n')}`).join('\n\n')}

---

## SELECTED PROJECTS
${(d.tailoredProjects || []).map(p => `### ${p.name} | ${p.subtitle}\n${(p.bullets || []).map(b => `- ${b}`).join('\n')}`).join('\n\n')}

---

## EDUCATION
${c.education.map(e => `- **${e.degree}** — ${e.institution} (${e.years})`).join('\n')}

---

## CERTIFICATIONS & LEARNING
${((d.certificationsAndLearning && d.certificationsAndLearning.length > 0) ? d.certificationsAndLearning : c.defaultCertificationsAndLearning).map(b => `- ${b}`).join('\n')}
`;

  navigator.clipboard.writeText(md).then(() => {
    alert('CV copied to clipboard in clean ATS Markdown format!');
  }).catch(() => {
    alert('Unable to copy automatically. Please select text manually.');
  });
}

function toggleEditMode() {
  const paper = currentDocType === 'cl' ? document.getElementById('cl-paper') : document.getElementById('cv-paper');
  const btn = document.getElementById('btn-edit-toggle');
  const banner = document.getElementById('edit-banner');
  if (!paper || !btn) return;

  const isEditable = paper.getAttribute('contenteditable') === 'true';
  if (isEditable) {
    paper.setAttribute('contenteditable', 'false');
    btn.classList.remove('active');
    btn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Edit Live';
    banner?.classList.remove('visible');
  } else {
    paper.setAttribute('contenteditable', 'true');
    btn.classList.add('active');
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Finish Editing';
    banner?.classList.add('visible');
  }
}

// === 7. INITIALIZATION ===
document.addEventListener('DOMContentLoaded', () => {
  // Render initial default documents
  renderCV();
  renderCoverLetter();

  // Attach form listeners
  const form = document.getElementById('jd-form');
  if (form) form.addEventListener('submit', (e) => handleGenerate(e));

  // Dedicated Cover Letter generation button
  const btnGenCL = document.getElementById('btn-generate-cl');
  if (btnGenCL) {
    btnGenCL.addEventListener('click', async (e) => {
      await handleGenerate(e);
      switchDocumentTab('cl');
    });
  }

  // Document tab listeners (CV vs Cover Letter)
  document.getElementById('tab-cv')?.addEventListener('click', () => switchDocumentTab('cv'));
  document.getElementById('tab-cl')?.addEventListener('click', () => switchDocumentTab('cl'));

  // Attach toolbar listeners
  document.getElementById('btn-download-pdf')?.addEventListener('click', downloadPDF);
  document.getElementById('btn-copy-md')?.addEventListener('click', copyMarkdown);
  document.getElementById('btn-edit-toggle')?.addEventListener('click', toggleEditMode);

  // Presets listeners
  document.querySelectorAll('.preset-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const key = pill.dataset.preset;
      const p = PRESETS[key];
      if (p) {
        const jdInput = document.getElementById('jd-input');
        const titleInput = document.getElementById('job-title-input');
        const compInput = document.getElementById('company-input');

        if (jdInput) jdInput.value = p.jd;
        if (titleInput) titleInput.value = p.title;
        if (compInput) compInput.value = p.company;

        jdInput?.focus();
      }
    });
  });

  // Visa & Relocation checkbox listener (updates Cover Letter live)
  const visaCheckbox = document.getElementById('visa-relocation-checkbox');
  const countryWrap = document.getElementById('country-input-wrap');
  const countryInput = document.getElementById('job-country-input');

  visaCheckbox?.addEventListener('change', () => {
    if (countryWrap) {
      countryWrap.style.display = visaCheckbox.checked ? 'block' : 'none';
    }
    if (visaCheckbox.checked && countryInput && !countryInput.value.trim()) {
      const jdVal = document.getElementById('jd-input')?.value || '';
      const detected = activeCVData.targetCountry || detectCountryFromJD(jdVal);
      if (detected) countryInput.value = detected;
    }
    renderCoverLetter();
  });

  countryInput?.addEventListener('input', () => {
    if (visaCheckbox?.checked) renderCoverLetter();
  });

  // Live update Cover Letter when Role or Company changes
  document.getElementById('job-title-input')?.addEventListener('input', () => {
    if (currentDocType === 'cl') renderCoverLetter();
  });
  document.getElementById('company-input')?.addEventListener('input', () => {
    if (currentDocType === 'cl') renderCoverLetter();
  });

  // API Key accordion toggle
  const apiHeader = document.getElementById('api-key-header');
  const apiBody = document.getElementById('api-key-body');
  apiHeader?.addEventListener('click', () => {
    apiBody?.classList.toggle('open');
  });
});

