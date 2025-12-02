import { StudentProfile } from '@/types';
import { FitScoreBreakdown } from '@/types';

export function calculateFitScore(
  student: StudentProfile,
  jobRequirements: string[],
  jobLocation: string,
  jobTitle: string
): FitScoreBreakdown {
  // Skills match (0-40 points)
  const studentSkillsLower = student.skills.map((s) => s.toLowerCase());
  const jobReqsLower = jobRequirements.map((r) => r.toLowerCase());
  const matchingSkills = jobReqsLower.filter((req) =>
    studentSkillsLower.some((skill) => skill.includes(req) || req.includes(skill))
  ).length;
  const skillsScore = Math.min(40, (matchingSkills / Math.max(1, jobReqsLower.length)) * 40);

  // Location match (0-30 points)
  const locationScore =
    student.location.toLowerCase() === jobLocation.toLowerCase() ? 30 : 0;

  // Role preference match (0-30 points)
  const preferredRolesLower = student.preferredRoles.map((r) => r.toLowerCase());
  const roleScore = preferredRolesLower.some(
    (pref) => pref.includes(jobTitle.toLowerCase()) || jobTitle.toLowerCase().includes(pref)
  )
    ? 30
    : 0;

  const total = Math.round(skillsScore + locationScore + roleScore);

  return {
    skillsMatch: Math.round(skillsScore),
    locationMatch: locationScore,
    roleMatch: roleScore,
    total,
  };
}
