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

function retrieveStructuredContext(sourceData, query) {
  const queryLower = query.toLowerCase();

  const rankedSkillGroups = [...(sourceData.skillGroups || [])]
    .map(g => ({ ...g, _score: scoreItemAgainstJD(g, queryLower) }))
    .sort((a, b) => b._score - a._score);

  const flipick = (sourceData.experiences || []).find(e => e.id === 'flipick');
  const rankedAchievements = [...(flipick?.achievements || [])]
    .map(a => ({ ...a, _score: scoreItemAgainstJD(a, queryLower) }))
    .sort((a, b) => b._score - a._score);

  const rankedProjects = [...(sourceData.projects || [])]
    .map(p => ({ ...p, _score: scoreItemAgainstJD(p, queryLower) }))
    .sort((a, b) => b._score - a._score);

  return {
    rankedSkillGroups,
    rankedAchievements,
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
  // Safe canonical aliases directly backed by source skills
  ['openai', 'claude', 'gemini', 'llm', 'llms', 'rag', 'api', 'apis', 'rest', 'json', 'xml', 'pdf', 'pptx', 'scorm', 'lms', 'aws', 'ec2', 'linux', 'ubuntu', 'windows', 'gunicorn', 'nginx', 'git', 'python', 'flask', 'javascript', 'fabric.js', 'three.js', 'html', 'css', 'veo', 'kling', 'elevenlabs', 'tts', 'd-id', 'wordpress', 'firebase', 'sap', 'erp', 'salesforce', 'flow', 'mfa', 'sso', 'mailchimp', 'embeddings', 'vector', 'chunking', 'prompting'].forEach(a => sourceSkillTokens.add(a));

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

    const systemPrompt = `You are an ATS Resume Architect tailoring Thananjayan Aruljothy's 1-page CV for a specific Job Description (JD).

=== STRICT REWORD & REORDER ONLY RULES (NEVER INVENT ANYTHING) ===
1. SOURCE-ONLY CONSTRAINT: You MUST ONLY reword and reorder achievements, skills, projects, and metrics from the VERIFIED SOURCE DATA provided below.
2. ZERO NEW SKILLS/TOOLS/METRICS: Do NOT add any skill, framework, domain, or number/percentage that is NOT explicitly present in the VERIFIED SOURCE DATA.
   - If the JD asks for skills he does not have (e.g. Kubernetes, AWS Lambda, Java, C#, Docker, maritime software, offline sync), DO NOT include them anywhere in the CV.
   - Do NOT invent percentages or fake metrics (never write "30% faster" or "10,000 users"). Only use verified numbers from the source (e.g. 3+ years, 3 production LLM providers, 4 production AI applications, 8s video clips, 100+ trucks/bowsers, 10 Superbadges).
3. NO PLACEHOLDER OR RECRUITER-NOTE LABELS:
   - NEVER use template labels like "Primary Domain (e.g. ...)", "Growing Into / Domain Alignment", or notes like "Studying domain-specific practices relevant to JD".
4. NO VAGUE PHRASING:
   - NEVER write "Contributed to". State the exact work built from the source (e.g. "Built the RAG pipeline...", "Engineered multi-service AI video workflows...").
5. TITLE GUARDRAIL:
   - Never label Thananjayan as "Senior Software Engineer" (SSE) or "Lead" in targetTitle.
   - targetTitle must start with "FULLSTACK AI ENGINEER", "PYTHON ENGINEER", "FULLSTACK ENGINEER", or "AI BUILDER", followed by a subtitle from his VERIFIED stack matching the JD (e.g. "FULLSTACK AI ENGINEER | RAG & LLM INTEGRATION").
6. TARGET 1 PAGE:
   - Keep summary to 2–3 crisp lines.
   - Keep Flipick to 3–5 concise, 1-line-where-possible bullets ranked by JD relevance.
   - Select the 2–3 projects closest to the JD, each with stack and 1 crisp outcome bullet.`;

    const userPrompt = `TARGET ROLE TO APPLY FOR: ${targetRoleName}
TARGET COMPANY: ${targetCompanyName}

=== JOB DESCRIPTION ===
${jobDescription}

=== VERIFIED SOURCE DATA (REWORD & REORDER ONLY FROM THIS) ===
SKILL GROUPS (ranked by JD relevance):
${JSON.stringify(retrieved.rankedSkillGroups.map(g => ({ category: g.category, skills: g.skills })), null, 2)}

FLIPICK ACHIEVEMENTS (Apr 2023 – Aug 2026, ranked by JD relevance):
${JSON.stringify(retrieved.rankedAchievements.map(a => ({ id: a.id, text: a.text, skills: a.skills, metrics: a.metrics })), null, 2)}

PROJECTS (ranked by JD relevance):
${JSON.stringify(retrieved.rankedProjects.map(p => ({ name: p.name, subtitle: p.subtitle, outcome: p.outcome, metrics: p.metrics })), null, 2)}

CERTIFICATIONS & LEARNING (FIXED):
${JSON.stringify(sourceData.certificationsAndLearning)}

Return ONLY valid JSON with these exact keys:
{
  "targetTitle": "Title matched to JD using ONLY verified skills (e.g. 'FULLSTACK AI ENGINEER | RAG & LLM INTEGRATION'). Never Senior/Lead.",
  "targetCountry": "Country of job location from JD (e.g. 'Norway', 'Singapore'), or '' if Remote/unspecified.",
  "summary": "2-3 lines ONLY: years of experience (3+ years), the 2-3 matched JD keywords from his verified stack, and at least one verified numeric proof point (e.g. 4 production AI applications, 3 production LLM providers).",
  "coreSkills": [
    { "category": "Exact category from SKILL GROUPS ordered by JD relevance (e.g. LLMs & RAG, Backend & APIs, Cloud & Deployment, Frontend & Media, Enterprise & Tools)", "skills": "Comma-separated verified skills from that group, ordered with JD terms first" }
  ],
  "tailoredFlipickExperience": [
    "3-5 concise 1-line bullets reworded/reordered ONLY from FLIPICK ACHIEVEMENTS above, keeping verified metrics intact."
  ],
  "tailoredProjects": [
    {
      "name": "Project name from PROJECTS",
      "subtitle": "Stack from PROJECTS",
      "bullets": ["1 crisp outcome bullet reworded from project outcome"]
    }
  ],
  "certificationsAndLearning": [
    "Keep exact concrete items from CERTIFICATIONS & LEARNING"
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
