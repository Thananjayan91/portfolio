/**
 * Vercel Serverless Function: /api/generate-cv
 * Tailored CV Generator Pipeline using Structured Source Retrieval + OpenAI Reword/Reorder + Verification
 */

import fs from 'fs';
import path from 'path';

function loadJsonFile(filename) {
  const possiblePaths = [
    path.join(process.cwd(), 'data', filename),
    path.join(process.cwd(), 'public', 'data', filename),
    path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..', 'data', filename)
  ];

  for (const p of possiblePaths) {
    try {
      if (fs.existsSync(p)) {
        return JSON.parse(fs.readFileSync(p, 'utf-8'));
      }
    } catch (e) {
      // Continue searching
    }
  }
  return null;
}

function scoreItemAgainstJD(item, queryLower) {
  const tokens = queryLower.split(/[^a-z0-9+#.]+/).filter(t => t.length > 1);
  let score = 0;

  const skills = (item.skills || []).map(s => s.toLowerCase());
  const domains = (item.domain || []).map(d => d.toLowerCase());
  const text = `${item.text || ''} ${item.outcome || ''} ${item.name || ''} ${item.category || ''}`.toLowerCase();

  for (const skill of skills) {
    if (queryLower.includes(skill)) score += 5;
    for (const part of skill.split(/[\s,/&]+/)) {
      if (part.length > 2 && queryLower.includes(part)) score += 2;
    }
  }

  for (const dom of domains) {
    if (queryLower.includes(dom)) score += 3;
  }

  for (const tok of tokens) {
    if (tok.length > 3 && text.includes(tok)) score += 1;
  }

  return score;
}

function detectPrimaryDomain(query) {
  const q = query.toLowerCase();
  const scores = {
    ai_engineering: 0,
    logistics_management: 0,
    salesforce: 0
  };

  const aiTerms = ['ai', 'llm', 'rag', 'genai', 'openai', 'claude', 'gemini', 'python', 'flask', 'langchain', 'vector', 'embedding', 'chatbot', 'fullstack', 'full stack', 'full-stack', 'backend', 'api'];
  const logisticsTerms = ['logistics', 'supply chain', 'transport', 'fleet', 'sap', 'erp', 'dispatch', 'warehouse', 'procurement', 'shipping', 'freight', 'delivery', 'operations', 'inventory'];
  const salesforceTerms = ['salesforce', 'trailhead', 'apex', 'lwc', 'lightning', 'superbadge', 'crm', 'sales cloud', 'service cloud', 'salesforce flow', 'soql'];

  for (const t of aiTerms) if (q.includes(t)) scores.ai_engineering += 1;
  for (const t of logisticsTerms) if (q.includes(t)) scores.logistics_management += 2;
  for (const t of salesforceTerms) if (q.includes(t)) scores.salesforce += 3;

  if (scores.salesforce >= scores.ai_engineering && scores.salesforce >= scores.logistics_management && scores.salesforce >= 3) {
    return 'salesforce';
  }
  if (scores.logistics_management > scores.ai_engineering && scores.logistics_management >= 2) {
    return 'logistics_management';
  }
  return 'ai_engineering';
}

function retrieveStructuredContext(sourceData, query) {
  const queryLower = query.toLowerCase();
  const primaryDomain = detectPrimaryDomain(query);

  const rankedSkillGroups = [...(sourceData.skillGroups || [])]
    .map(g => ({ ...g, _score: scoreItemAgainstJD(g, queryLower) }))
    .sort((a, b) => b._score - a._score);

  const flipick = (sourceData.experiences || []).find(e => e.id === 'flipick');
  const rankedFlipick = [...(flipick?.achievements || [])]
    .map(a => ({ ...a, _score: scoreItemAgainstJD(a, queryLower) }))
    .sort((a, b) => b._score - a._score);

  const insee = (sourceData.experiences || []).find(e => e.id === 'insee');
  const rankedInsee = [...(insee?.achievements || [])]
    .map(a => ({ ...a, _score: scoreItemAgainstJD(a, queryLower) }))
    .sort((a, b) => b._score - a._score);

  const rankedProjects = [...(sourceData.projects || [])]
    .map(p => ({ ...p, _score: scoreItemAgainstJD(p, queryLower) }))
    .sort((a, b) => b._score - a._score);

  return {
    primaryDomain,
    rankedSkillGroups,
    rankedAchievements: rankedFlipick,
    rankedInsee,
    rankedProjects
  };
}

function verifyGeneratedCV(parsedResult, sourceData) {
  const flaggedSkills = [];
  const flaggedMetrics = [];

  if (!sourceData) {
    return { passed: true, flaggedSkills, flaggedMetrics };
  }

  // Build canonical verified skill dictionary from cv_source.json
  const sourceSkillTokens = new Set();
  for (const group of (sourceData.skillGroups || [])) {
    for (const s of (group.skills || [])) {
      const lower = s.toLowerCase().trim();
      sourceSkillTokens.add(lower);
      for (const part of lower.split(/[\s,/()&-]+/)) {
        if (part.length >= 2) sourceSkillTokens.add(part);
      }
    }
  }
  // Safe canonical aliases directly backed by source skills across AI, Logistics, and Salesforce
  [
    'openai', 'claude', 'gemini', 'llm', 'llms', 'rag', 'api', 'apis', 'rest', 'json', 'xml', 'pdf', 'pptx', 'scorm', 'lms',
    'aws', 'ec2', 'linux', 'ubuntu', 'windows', 'gunicorn', 'nginx', 'git', 'python', 'flask', 'javascript', 'fabric.js',
    'three.js', 'html', 'css', 'veo', 'kling', 'elevenlabs', 'tts', 'd-id', 'wordpress', 'firebase', 'mailchimp',
    'embeddings', 'vector', 'chunking', 'prompting', 'sap', 'erp', 'logistics', 'supply', 'chain', 'fleet', 'transport',
    'dispatch', 'order', 'processing', 'vendor', 'shift', 'safety', 'sales', 'salesforce', 'flow', 'approval', 'mfa', 'sso',
    'reports', 'dashboards', 'apex', 'lwc', 'trailhead', 'superbadges', 'crm', 'email', 'workflows', 'objects'
  ].forEach(a => sourceSkillTokens.add(a));

  // Verify coreSkills entries trace back to source
  for (const row of (parsedResult.coreSkills || [])) {
    const items = String(row.skills || '').split(/[,;|]+/).map(s => s.trim()).filter(Boolean);
    for (const item of items) {
      const itemLower = item.toLowerCase();
      const words = itemLower.split(/[\s/()&-]+/).filter(w => w.length >= 2);
      const matchesSource = sourceSkillTokens.has(itemLower) || words.some(w => sourceSkillTokens.has(w));
      if (!matchesSource) {
        flaggedSkills.push(item);
      }
    }
  }

  // Verify numbers/metrics in summary, Flipick bullets, and projects trace back to allowedNumbers
  const allowedNumbers = new Set((sourceData.candidate?.allowedNumbers || []).map(n => n.toLowerCase()));
  const textBlocks = [
    parsedResult.summary || '',
    ...(parsedResult.tailoredFlipickExperience || []),
    ...(parsedResult.tailoredInseeExperience || []),
    ...(parsedResult.tailoredProjects || []).flatMap(p => p.bullets || [])
  ];

  for (const block of textBlocks) {
    const matches = String(block).match(/\b\d+(?:\.\d+)?%?\+?\b/g) || [];
    for (const num of matches) {
      const normalized = num.toLowerCase();
      const baseNum = normalized.replace(/[+%]/g, '');
      if (!allowedNumbers.has(normalized) && !allowedNumbers.has(baseNum)) {
        if (!flaggedMetrics.includes(num)) {
          flaggedMetrics.push(num);
        }
      }
    }
  }

  return {
    passed: flaggedSkills.length === 0 && flaggedMetrics.length === 0,
    flaggedSkills: [...new Set(flaggedSkills)].slice(0, 8),
    flaggedMetrics: [...new Set(flaggedMetrics)].slice(0, 8)
  };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-API-Key');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(200).json({ status: 'active', message: 'Tailored CV Generator RAG API is live.' });
  }

  try {
    const { jobDescription, jobTitle = '', companyName = '', apiKey: clientApiKey } = req.body || {};
    const apiKey = clientApiKey || req.headers['x-api-key'] || process.env.OPENAI_API_KEY;

    if (!jobDescription || typeof jobDescription !== 'string' || jobDescription.trim().length < 20) {
      return res.status(400).json({ error: 'Please provide a valid Job Description (minimum 20 characters).' });
    }

    if (!apiKey) {
      return res.status(400).json({
        error: 'OpenAI API key missing. Please provide your OpenAI API key or configure OPENAI_API_KEY in Vercel environment variables.'
      });
    }

    const sourceData = loadJsonFile('cv_source.json');
    if (!sourceData) {
      return res.status(500).json({ error: 'Candidate source file data/cv_source.json not found.' });
    }

    const query = `${jobTitle} ${companyName} ${jobDescription}`.slice(0, 2000);
    const retrieved = retrieveStructuredContext(sourceData, query);

    const targetRoleName = (jobTitle || '').trim() || 'Software Engineer';
    const targetCompanyName = (companyName || '').trim() || 'Target Company';

    const domainGuidance = {
      ai_engineering: `DETECTED DOMAIN TRACK: AI ENGINEERING
- targetTitle: Start with "FULLSTACK AI ENGINEER", "PYTHON ENGINEER", "FULLSTACK ENGINEER", or "AI BUILDER" + verified AI/Python stack subtitle (e.g. "FULLSTACK AI ENGINEER | RAG & LLM INTEGRATION").
- Flipick (Apr 2023 – Aug 2026): 4-5 crisp bullets ranked by JD relevance.
- INSEE Cement (Apr 2016 – Aug 2019): 1 concise bullet.`,
      logistics_management: `DETECTED DOMAIN TRACK: LOGISTICS MANAGEMENT & OPERATIONS
- targetTitle: Start with "LOGISTICS & OPERATIONS SPECIALIST", "SUPPLY CHAIN & SAP OPERATIONS ANALYST", or "OPERATIONS & TECH SYSTEMS COORDINATOR" + verified skills (e.g. "LOGISTICS & OPERATIONS SPECIALIST | SAP ERP, FLEET & WORKFLOW AUTOMATION"). Never Senior/Lead.
- Highlight his BSc in Transport & Logistics Management + 3.5 years at INSEE Cement (100+ trucks/bowsers, 8-10 transport providers, SAP ERP) + Python/automation skills.
- INSEE Cement (Apr 2016 – Aug 2019): Expand to 3-4 concise bullets from INSEE ACHIEVEMENTS below.
- Flipick (Apr 2023 – Aug 2026): Keep to 2-3 concise bullets emphasizing data pipelines, workflow automation, and REST APIs.`,
      salesforce: `DETECTED DOMAIN TRACK: SALESFORCE (SELF-LEARNED TRAILHEAD RANGER)
- CRITICAL HONESTY RULE: Salesforce Trailhead Ranger (10 Superbadges) is self-directed platform learning, NEVER paid Salesforce employment. Do NOT claim paid Salesforce developer/admin work at Flipick or INSEE.
- targetTitle: Use an honest title such as "SALESFORCE PLATFORM BUILDER (TRAILHEAD RANGER) | FLOW, AUTOMATION & REST APIS" or "CRM & AUTOMATION SPECIALIST | SALESFORCE FLOW, PYTHON & APIS".
- Core Skills: Put "Salesforce & Enterprise Tools" FIRST, followed by "Backend & APIs" (REST APIs, JSON, XML, Mailchimp Integration).
- Certifications & Learning: Include the Salesforce Trailhead Ranger highlights (Flow, Approval Processes, MFA/SSO, Reports & Dashboards, ongoing Apex/LWC self-study).
- Flipick: 3-4 concise bullets highlighting REST APIs, JSON/XML, Mailchimp/third-party integrations, and automation.`
    }[retrieved.primaryDomain];

    const systemPrompt = `You are an ATS Resume Architect tailoring Thananjayan Aruljothy's 1-page CV for a specific Job Description (JD).

=== STRICT REWORD & REORDER ONLY RULES (NEVER INVENT ANYTHING) ===
1. SOURCE-ONLY CONSTRAINT: You MUST ONLY reword and reorder achievements, skills, projects, and metrics from the VERIFIED SOURCE DATA provided below.
2. ZERO NEW SKILLS/TOOLS/METRICS: Do NOT add any skill, framework, domain, or number/percentage that is NOT explicitly present in the VERIFIED SOURCE DATA.
   - If the JD asks for skills he does not have (e.g. Kubernetes, AWS Lambda, Java, C#, Docker, maritime software, offline sync), DO NOT include them anywhere in the CV.
   - Do NOT invent percentages or fake metrics (never write "30% faster" or "10,000 users"). Only use verified numbers from the source (e.g. 3+ years, 3.5 years, 3 production LLM providers, 4 production AI applications, 8s video clips, 100+ trucks/bowsers, 8–10 transport providers, 1 shift assistant, 10 Superbadges).
3. NO PLACEHOLDER OR RECRUITER-NOTE LABELS:
   - NEVER use template labels like "Primary Domain (e.g. ...)", "Growing Into / Domain Alignment", or notes like "Studying domain-specific practices relevant to JD".
4. NO VAGUE PHRASING:
   - NEVER write "Contributed to". State the exact work built from the source.
5. TITLE GUARDRAIL:
   - Never label Thananjayan as "Senior Software Engineer" (SSE) or "Lead" in targetTitle.
6. TARGET 1 PAGE:
   - Keep summary to 2–3 crisp lines.
   - Keep bullets 1 line where possible.
   - Select the 2–3 projects closest to the JD, each with stack and 1 crisp outcome bullet.

=== DOMAIN TRACK STRATEGY ===
${domainGuidance}`;

    const userPrompt = `TARGET ROLE TO APPLY FOR: ${targetRoleName}
TARGET COMPANY: ${targetCompanyName}

=== JOB DESCRIPTION ===
${jobDescription}

=== VERIFIED SOURCE DATA (REWORD & REORDER ONLY FROM THIS) ===
SKILL GROUPS (ranked by JD relevance):
${JSON.stringify(retrieved.rankedSkillGroups.map(g => ({ category: g.category, skills: g.skills })), null, 2)}

FLIPICK ACHIEVEMENTS (Apr 2023 – Aug 2026, ranked by JD relevance):
${JSON.stringify(retrieved.rankedAchievements.map(a => ({ id: a.id, text: a.text, skills: a.skills, metrics: a.metrics })), null, 2)}

INSEE CEMENT ACHIEVEMENTS (Apr 2016 – Aug 2019, ranked by JD relevance):
${JSON.stringify(retrieved.rankedInsee.map(a => ({ id: a.id, text: a.text, skills: a.skills, metrics: a.metrics })), null, 2)}

SALESFORCE SELF-LEARNING (Trailhead Ranger — Self-Directed Only):
${JSON.stringify(sourceData.salesforceSelfLearning, null, 2)}

PROJECTS (ranked by JD relevance):
${JSON.stringify(retrieved.rankedProjects.map(p => ({ name: p.name, subtitle: p.subtitle, outcome: p.outcome, metrics: p.metrics })), null, 2)}

CERTIFICATIONS & LEARNING (FIXED):
${JSON.stringify(sourceData.certificationsAndLearning)}

Return ONLY valid JSON with these exact keys:
{
  "domainTrack": "${retrieved.primaryDomain}",
  "targetTitle": "Title matched to JD and domain track using ONLY verified skills. Never Senior/Lead.",
  "targetCountry": "Country of job location from JD (e.g. 'Norway', 'Singapore'), or '' if Remote/unspecified.",
  "summary": "2-3 lines ONLY: years of experience (3+ years AI/software or 3.5 years logistics as relevant), the 2-3 matched JD keywords from his verified stack, and at least one verified numeric proof point.",
  "coreSkills": [
    { "category": "1st most relevant category from SKILL GROUPS", "skills": "Comma-separated verified skills from that group, JD terms first" },
    { "category": "2nd most relevant category from SKILL GROUPS", "skills": "Comma-separated verified skills" },
    { "category": "3rd most relevant category from SKILL GROUPS", "skills": "Comma-separated verified skills" },
    { "category": "4th most relevant category from SKILL GROUPS", "skills": "Comma-separated verified skills" },
    { "category": "5th most relevant category from SKILL GROUPS", "skills": "Comma-separated verified skills" }
  ],
  "tailoredFlipickExperience": [
    "4-5 concise bullets reworded/reordered ONLY from FLIPICK ACHIEVEMENTS above (2-3 bullets if Logistics track)."
  ],
  "tailoredInseeExperience": [
    "1 bullet for AI/Salesforce JDs, or 3-4 bullets for Logistics JDs, reworded/reordered ONLY from INSEE CEMENT ACHIEVEMENTS above."
  ],
  "tailoredProjects": [
    {
      "name": "1st closest project name from PROJECTS",
      "subtitle": "Stack from PROJECTS",
      "bullets": ["1 crisp outcome bullet reworded from project outcome"]
    },
    {
      "name": "2nd closest project name from PROJECTS",
      "subtitle": "Stack from PROJECTS",
      "bullets": ["1 crisp outcome bullet reworded from project outcome"]
    },
    {
      "name": "3rd closest project name from PROJECTS",
      "subtitle": "Stack from PROJECTS",
      "bullets": ["1 crisp outcome bullet reworded from project outcome"]
    }
  ],
  "certificationsAndLearning": [
    "Concrete items from CERTIFICATIONS & LEARNING (or expanded with SALESFORCE SELF-LEARNING highlights for Salesforce JDs)"
  ],
  "coverLetter": {
    "salutation": "Dear Hiring Team,",
    "subject": "RE: Application for ${targetRoleName}",
    "paragraphs": [
      "I am writing to express my strong enthusiasm for the ${targetRoleName} position at ${targetCompanyName}. With 3+ years of experience building and deploying 4 production AI applications and Python/Flask REST services at Flipick, I bring hands-on delivery across multi-LLM integrations and automated workflows.",
      "In reviewing your needs for ${targetCompanyName}, [connect 2-3 matched JD requirements directly to verified Flipick RAG/LLM/Python/AWS EC2 work without inventing unfamiliar skills].",
      "Beyond backend APIs, I built an automated PDF/PPTX-to-SCORM course generator and a multi-service AI video platform integrating Gemini, Google Veo 3, Kling, and Fabric.js, deployed on AWS EC2 with Gunicorn and Nginx.",
      "I hold a Bachelor of Information Technology (BIT) from the University of Colombo (UCSC) and Salesforce Trailhead Ranger status with 10 Superbadges.",
      "I would welcome the opportunity to discuss how my verified Python, backend, and AI engineering experience can support ${targetCompanyName}. Thank you for your time and consideration."
    ],
    "signoff": "Sincerely,\\nThananjayan Aruljothy\\nFullstack AI Engineer"
  },
  "matchAnalysis": {
    "matchScore": 85,
    "matchedKeywords": ["Verified Keyword1", "Verified Keyword2", "Verified Keyword3"],
    "keyStrengths": ["Strength 1 grounded in source", "Strength 2 grounded in source"],
    "customPitch": "2-sentence outreach pitch grounded strictly in verified source facts."
  }
}`;

    const completionRes = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.2,
        response_format: { type: 'json_object' }
      })
    });

    if (!completionRes.ok) {
      const errData = await completionRes.json().catch(() => ({}));
      return res.status(completionRes.status).json({
        error: 'OpenAI API error',
        details: errData.error?.message || completionRes.statusText
      });
    }

    const completionData = await completionRes.json();
    const rawContent = completionData.choices?.[0]?.message?.content;

    let parsedResult;
    try {
      parsedResult = JSON.parse(rawContent);
    } catch (parseErr) {
      return res.status(500).json({
        error: 'Failed to parse JSON response from LLM',
        raw: rawContent
      });
    }

    // Deterministic backfill so CV never looks sparse (ensures 5 skill lines, 3 projects, and full role bullets)
    if (!Array.isArray(parsedResult.coreSkills)) parsedResult.coreSkills = [];
    const existingCats = new Set(parsedResult.coreSkills.map(s => String(s.category || '').toLowerCase()));
    for (const grp of retrieved.rankedSkillGroups) {
      if (parsedResult.coreSkills.length >= 5) break;
      if (!existingCats.has(grp.category.toLowerCase())) {
        parsedResult.coreSkills.push({
          category: grp.category,
          skills: grp.skills.join(', ')
        });
        existingCats.add(grp.category.toLowerCase());
      }
    }

    if (!Array.isArray(parsedResult.tailoredProjects)) parsedResult.tailoredProjects = [];
    const existingProjs = new Set(parsedResult.tailoredProjects.map(p => String(p.name || '').toLowerCase()));
    for (const proj of retrieved.rankedProjects) {
      if (parsedResult.tailoredProjects.length >= 3) break;
      if (!existingProjs.has(proj.name.toLowerCase())) {
        parsedResult.tailoredProjects.push({
          name: proj.name,
          subtitle: proj.subtitle,
          bullets: [proj.outcome]
        });
        existingProjs.add(proj.name.toLowerCase());
      }
    }

    if (!Array.isArray(parsedResult.tailoredFlipickExperience)) parsedResult.tailoredFlipickExperience = [];
    const minFlipick = retrieved.primaryDomain === 'logistics_management' ? 2 : 4;
    if (parsedResult.tailoredFlipickExperience.length < minFlipick) {
      const existingText = parsedResult.tailoredFlipickExperience.join(' ').toLowerCase();
      for (const ach of retrieved.rankedAchievements) {
        if (parsedResult.tailoredFlipickExperience.length >= minFlipick) break;
        if (!existingText.includes(ach.text.slice(0, 28).toLowerCase())) {
          parsedResult.tailoredFlipickExperience.push(ach.text);
        }
      }
    }

    if (retrieved.primaryDomain === 'logistics_management') {
      if (!Array.isArray(parsedResult.tailoredInseeExperience)) parsedResult.tailoredInseeExperience = [];
      if (parsedResult.tailoredInseeExperience.length < 3) {
        const existingInsee = parsedResult.tailoredInseeExperience.join(' ').toLowerCase();
        for (const ach of retrieved.rankedInsee) {
          if (parsedResult.tailoredInseeExperience.length >= 3) break;
          if (!existingInsee.includes(ach.text.slice(0, 28).toLowerCase())) {
            parsedResult.tailoredInseeExperience.push(ach.text);
          }
        }
      }
    }

    // Run deterministic source-traceability verification
    parsedResult.verification = verifyGeneratedCV(parsedResult, sourceData);

    return res.status(200).json({
      success: true,
      data: parsedResult
    });

  } catch (err) {
    console.error('Tailored CV Generation Error:', err);
    return res.status(500).json({
      error: 'Internal server error while generating tailored CV',
      details: err.message
    });
  }
}
