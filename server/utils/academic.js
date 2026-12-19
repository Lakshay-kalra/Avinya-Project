import { db } from '../config/db.js';

export function parseSemesterNumber(semester, year) {
  const semMatch = String(semester || '').match(/(\d+)/);
  if (semMatch) return Number(semMatch[1]);
  const yrMatch = String(year || '').match(/(\d+)/);
  if (yrMatch) return Number(yrMatch[1]) * 2 - 1;
  return 1;
}

export function computeIsSenior(user) {
  const sem = parseSemesterNumber(user.semester, user.year);
  if (sem >= 5) return true;
  if (!user.branch) return false;
  const minSem = db
    .prepare('SELECT MIN(CAST(REPLACE(REPLACE(LOWER(COALESCE(semester, "1")), "semester ", ""), "sem ", "") AS INTEGER)) as min_sem FROM users WHERE LOWER(branch) = LOWER(?)')
    .get(user.branch)?.min_sem;
  return typeof minSem === 'number' && minSem > 0 && sem >= minSem + 2;
}

const parseJsonArray = (val) => {
  if (Array.isArray(val)) return val;
  try {
    const parsed = JSON.parse(val || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export function enrichUserAcademic(u) {
  if (!u) return null;
  const semesterNum = parseSemesterNumber(u.semester, u.year);
  const isVerified = Boolean(Number(u.is_verified_student) === 1 || Number(u.email_verified) === 1);
  return {
    ...u,
    skills: parseJsonArray(u.skills),
    interests: parseJsonArray(u.interests),
    academic_interests: parseJsonArray(u.academic_interests),
    completed_subjects: parseJsonArray(u.completed_subjects),
    expertise_subjects: parseJsonArray(u.expertise_subjects),
    semester_num: semesterNum,
    is_senior: computeIsSenior(u),
    is_verified_student: isVerified,
    profile_completed: Boolean(u.branch && u.semester && u.bio),
  };
}
