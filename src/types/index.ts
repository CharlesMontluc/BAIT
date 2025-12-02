export type UserRole = 'student' | 'recruiter';

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  role: 'student';
  location: string;
  skills: string[];
  bio: string;
  preferredRoles: string[];
  availability: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface RecruiterProfile {
  id: string;
  name: string;
  email: string;
  role: 'recruiter';
  company: string;
  location: string;
  bio: string;
  createdAt: Date;
  updatedAt: Date;
}

export type UserProfile = StudentProfile | RecruiterProfile;

export interface JobPosting {
  id: string;
  recruiterId: string;
  company: string;
  title: string;
  description: string;
  requirements: string[];
  location: string;
  duration: string;
  stipend?: string;
  postedAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

export interface Application {
  id: string;
  jobId: string;
  studentId: string;
  recruiterId: string;
  status: 'pending' | 'interview' | 'offered' | 'rejected';
  fitScore: number;
  appliedAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  applicationId: string;
  senderId: string;
  senderRole: UserRole;
  content: string;
  createdAt: Date;
}

export interface FitScoreBreakdown {
  skillsMatch: number;
  locationMatch: number;
  roleMatch: number;
  total: number;
}
