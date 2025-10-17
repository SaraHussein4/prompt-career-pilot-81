export interface LiveJobMatch {
  id: string;
  title: string;
  company?: string;
  location?: string;
  applyUrl?: string;
  descriptionSnippet?: string;
  matchScore: number;
  missingSkills: string[];
}

export interface CandidateProfile {
  skills: string[];
  jobTitles: string[];
  location?: string;
}

const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY || '';
const JSEARCH_HOST = import.meta.env.VITE_JSEARCH_HOST || 'jsearch.p.rapidapi.com';

function buildQuery(profile: CandidateProfile): string {
  const title = (profile.jobTitles[0] || 'Engineer');
  const skills = profile.skills.slice(0, 5).join(' ');
  const loc = profile.location || '';
  return [title, skills, loc].filter(Boolean).join(' ');
}

function extractSkillsFromText(text: string): string[] {
  const normalized = text.toLowerCase();
  const tokens = normalized.match(/[a-zA-Z#+.\-]{2,}/g) || [];
  // naive de-dup
  return Array.from(new Set(tokens)).slice(0, 200);
}

function scoreMatch(candidateSkills: string[], jobText: string): { score: number; missing: string[] } {
  const jobSkills = extractSkillsFromText(jobText);
  const cand = new Set(candidateSkills.map(s => s.toLowerCase()));
  let hits = 0;
  const missing: string[] = [];
  cand.forEach(s => {
    // allow substring contains to be lenient
    const found = jobSkills.some(js => js.includes(s) || s.includes(js));
    if (found) hits += 1; else missing.push(s);
  });
  const score = cand.size === 0 ? 0 : Math.round((hits / cand.size) * 100);
  return { score, missing: missing.slice(0, 10) };
}

export async function findLiveJobMatches(profile: CandidateProfile, limit = 10): Promise<LiveJobMatch[]> {
  if (!RAPIDAPI_KEY) throw new Error('Missing VITE_RAPIDAPI_KEY');
  const query = buildQuery(profile);
  const url = `https://${JSEARCH_HOST}/search?query=${encodeURIComponent(query)}&page=1&num_pages=1`; // small page
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      'X-RapidAPI-Key': RAPIDAPI_KEY,
      'X-RapidAPI-Host': JSEARCH_HOST,
    },
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(`JSearch Error ${res.status}: ${t}`);
  }
  const data = await res.json();
  const results = Array.isArray(data?.data) ? data.data : [];
  const candidateSkills = profile.skills.map(s => s.toLowerCase());
  const matches: LiveJobMatch[] = results.slice(0, limit).map((j: any) => {
    const desc = String(j.job_description || j.job_highlights?.Qualifications?.join(' ') || '')
      .slice(0, 2000);
    const { score, missing } = scoreMatch(candidateSkills, desc);
    return {
      id: String(j.job_id || j.job_title + Math.random()),
      title: String(j.job_title || 'Job'),
      company: j.employer_name ? String(j.employer_name) : undefined,
      location: j.job_city && j.job_country ? `${j.job_city}, ${j.job_country}` : (j.job_country || undefined),
      applyUrl: j.job_apply_link || j.job_apply_is_direct && j.job_apply_link ? j.job_apply_link : j.job_google_link,
      descriptionSnippet: desc.slice(0, 240),
      matchScore: score,
      missingSkills: missing,
    };
  });
  return matches.sort((a, b) => b.matchScore - a.matchScore);
}


