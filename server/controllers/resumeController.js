const supabase = require('../config/supabase');
const axios = require('axios');

// GET /api/resume
exports.getResume = async (req, res) => {
  try {
    const { data: resume } = await supabase
      .from('resumes')
      .select('*')
      .eq('user_id', req.user.id)
      .single();

    if (!resume) {
      return res.json({
        user_id: req.user.id,
        personal_info: {},
        education: [],
        skills: {},
        projects: [],
        experience: [],
        certifications: [],
        ats_score: null,
        ats_breakdown: null,
      });
    }

    res.json(resume);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/resume
exports.saveResume = async (req, res) => {
  try {
    const { personal_info, education, skills, projects, experience, certifications } = req.body;

    // Build plain text for ATS scoring
    const plainText = buildResumeText(req.body);

    let ats_score = null;
    let ats_breakdown = null;
    try {
      const { data: scoreData } = await axios.post(
        `${process.env.FASTAPI_URL}/resume/score`,
        { text: plainText },
        { timeout: 5000 }
      );
      ats_score = scoreData.score;
      ats_breakdown = scoreData.breakdown;
    } catch {
      // FastAPI unavailable — save without score
    }

    const { data: resume, error } = await supabase
      .from('resumes')
      .upsert(
        {
          user_id: req.user.id,
          personal_info,
          education,
          skills,
          projects,
          experience,
          certifications,
          ats_score,
          ats_breakdown,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' }
      )
      .select()
      .single();

    if (error) return res.status(500).json({ message: error.message });

    res.json(resume);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

function buildResumeText(data) {
  const parts = [];
  if (data.personal_info?.name) parts.push(data.personal_info.name);
  if (data.skills) {
    const s = data.skills;
    parts.push([...(s.languages || []), ...(s.frameworks || []), ...(s.tools || [])].join(' '));
  }
  (data.projects || []).forEach((p) => parts.push(`${p.title} ${p.description}`));
  (data.experience || []).forEach((e) => parts.push(`${e.role} ${e.description}`));
  return parts.join('\n');
}
