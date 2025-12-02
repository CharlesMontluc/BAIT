import { db } from '@/lib/firebase';
import {
  collection,
  addDoc,
  serverTimestamp,
  writeBatch,
  deleteDoc,
  query,
  getDocs,
  doc,
} from 'firebase/firestore';

export async function generateDemoData() {
  try {
    // Clear existing data
    await clearAllData();

    const batch = writeBatch(db);

    // Create demo students
    const studentEmails = [
      'alice@student.com',
      'bob@student.com',
      'charlie@student.com',
      'diana@student.com',
    ];

    const studentProfiles = [
      {
        name: 'Alice Johnson',
        email: 'alice@student.com',
        role: 'student' as const,
        location: 'San Francisco, CA',
        skills: ['React', 'TypeScript', 'Node.js', 'Python'],
        bio: 'Junior CS student passionate about full-stack development',
        preferredRoles: ['Frontend Engineer', 'Full Stack Engineer'],
        availability: '3 months',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      {
        name: 'Bob Smith',
        email: 'bob@student.com',
        role: 'student' as const,
        location: 'New York, NY',
        skills: ['Java', 'Spring Boot', 'SQL', 'AWS'],
        bio: 'Backend-focused developer interested in cloud technologies',
        preferredRoles: ['Backend Engineer', 'DevOps Engineer'],
        availability: '6 weeks',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      {
        name: 'Charlie Lee',
        email: 'charlie@student.com',
        role: 'student' as const,
        location: 'Seattle, WA',
        skills: ['Python', 'Machine Learning', 'TensorFlow', 'Data Analysis'],
        bio: 'ML enthusiast looking for data science internships',
        preferredRoles: ['ML Engineer', 'Data Scientist'],
        availability: '4 months',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      {
        name: 'Diana Martinez',
        email: 'diana@student.com',
        role: 'student' as const,
        location: 'Austin, TX',
        skills: ['React', 'Vue.js', 'CSS', 'UX Design'],
        bio: 'UI/UX designer and frontend developer',
        preferredRoles: ['Frontend Engineer', 'UI/UX Designer'],
        availability: '8 weeks',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
    ];

    studentEmails.forEach((email, index) => {
      const docRef = doc(db, 'users', email);
      batch.set(docRef, studentProfiles[index]);
    });

    // Create demo recruiters
    const recruiterEmails = [
      'recruiter1@techcorp.com',
      'recruiter2@startup.io',
      'recruiter3@devshop.com',
    ];

    const recruiterProfiles = [
      {
        name: 'Emma Wilson',
        email: 'recruiter1@techcorp.com',
        role: 'recruiter' as const,
        company: 'TechCorp Inc',
        location: 'San Francisco, CA',
        bio: 'Hiring manager for full-stack and frontend roles',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      {
        name: 'James Chen',
        email: 'recruiter2@startup.io',
        role: 'recruiter' as const,
        company: 'StartupIO',
        location: 'New York, NY',
        bio: 'Building the best backend and DevOps team',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      {
        name: 'Sarah Ahmed',
        email: 'recruiter3@devshop.com',
        role: 'recruiter' as const,
        company: 'DevShop Agency',
        location: 'Austin, TX',
        bio: 'Looking for talented frontend developers and designers',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
    ];

    recruiterEmails.forEach((email, index) => {
      const docRef = doc(db, 'users', email);
      batch.set(docRef, recruiterProfiles[index]);
    });

    await batch.commit();

    // Create demo jobs
    const jobsRef = collection(db, 'jobs');
    const jobs = [
      {
        recruiterId: recruiterEmails[0],
        company: 'TechCorp Inc',
        title: 'Frontend Engineer Intern',
        description: 'Join our frontend team to build responsive web applications using React and TypeScript.',
        requirements: ['React', 'TypeScript', 'CSS', 'JavaScript'],
        location: 'San Francisco, CA',
        duration: '3 months',
        stipend: '$25/hr',
        postedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isActive: true,
      },
      {
        recruiterId: recruiterEmails[0],
        company: 'TechCorp Inc',
        title: 'Full Stack Developer Intern',
        description: 'Help build full-stack features with React and Node.js in a collaborative environment.',
        requirements: ['React', 'Node.js', 'SQL', 'JavaScript'],
        location: 'San Francisco, CA',
        duration: '4 months',
        stipend: '$28/hr',
        postedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isActive: true,
      },
      {
        recruiterId: recruiterEmails[1],
        company: 'StartupIO',
        title: 'Backend Engineer Intern',
        description: 'Work on scalable backend systems with Java and Spring Boot. Great learning opportunity!',
        requirements: ['Java', 'Spring Boot', 'SQL', 'AWS'],
        location: 'New York, NY',
        duration: '3 months',
        stipend: '$30/hr',
        postedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isActive: true,
      },
      {
        recruiterId: recruiterEmails[1],
        company: 'StartupIO',
        title: 'DevOps Engineer Intern',
        description: 'Learn modern DevOps practices including containerization, CI/CD, and cloud deployment.',
        requirements: ['AWS', 'Docker', 'Kubernetes', 'Linux'],
        location: 'New York, NY',
        duration: '3 months',
        stipend: '$32/hr',
        postedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isActive: true,
      },
      {
        recruiterId: recruiterEmails[2],
        company: 'DevShop Agency',
        title: 'ML Engineer Intern',
        description: 'Build and deploy machine learning models. Work with TensorFlow and real-world datasets.',
        requirements: ['Python', 'Machine Learning', 'TensorFlow', 'Data Analysis'],
        location: 'Austin, TX',
        duration: '4 months',
        stipend: '$26/hr',
        postedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isActive: true,
      },
      {
        recruiterId: recruiterEmails[2],
        company: 'DevShop Agency',
        title: 'UI/UX Designer Intern',
        description: 'Design beautiful user interfaces and work on user experience improvements.',
        requirements: ['UI Design', 'UX Design', 'Figma', 'Frontend'],
        location: 'Austin, TX',
        duration: '3 months',
        stipend: '$24/hr',
        postedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isActive: true,
      },
    ];

    const jobIds: string[] = [];
    for (const job of jobs) {
      const docRef = await addDoc(jobsRef, job);
      jobIds.push(docRef.id);
    }

    // Create demo applications
    const applications = [
      {
        jobId: jobIds[0],
        studentId: 'alice@student.com',
        recruiterId: recruiterEmails[0],
        status: 'pending' as const,
        fitScore: 85,
        appliedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      {
        jobId: jobIds[0],
        studentId: 'diana@student.com',
        recruiterId: recruiterEmails[0],
        status: 'interview' as const,
        fitScore: 92,
        appliedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      {
        jobId: jobIds[1],
        studentId: 'alice@student.com',
        recruiterId: recruiterEmails[0],
        status: 'pending' as const,
        fitScore: 88,
        appliedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      {
        jobId: jobIds[2],
        studentId: 'bob@student.com',
        recruiterId: recruiterEmails[1],
        status: 'pending' as const,
        fitScore: 90,
        appliedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      {
        jobId: jobIds[3],
        studentId: 'bob@student.com',
        recruiterId: recruiterEmails[1],
        status: 'offered' as const,
        fitScore: 87,
        appliedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      {
        jobId: jobIds[4],
        studentId: 'charlie@student.com',
        recruiterId: recruiterEmails[2],
        status: 'pending' as const,
        fitScore: 95,
        appliedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      {
        jobId: jobIds[5],
        studentId: 'diana@student.com',
        recruiterId: recruiterEmails[2],
        status: 'interview' as const,
        fitScore: 88,
        appliedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
    ];

    const appsRef = collection(db, 'applications');
    for (const app of applications) {
      await addDoc(appsRef, app);
    }

    return {
      success: true,
      message: 'Demo data generated successfully!',
      stats: {
        students: studentProfiles.length,
        recruiters: recruiterProfiles.length,
        jobs: jobs.length,
        applications: applications.length,
      },
    };
  } catch (error) {
    console.error('Error generating demo data:', error);
    throw error;
  }
}

async function clearAllData() {
  const collections_list = ['users', 'jobs', 'applications', 'messages'];

  for (const collectionName of collections_list) {
    const q = query(collection(db, collectionName));
    const querySnapshot = await getDocs(q);
    const batch = writeBatch(db);

    querySnapshot.docs.forEach((docSnapshot) => {
      batch.delete(docSnapshot.ref);
    });

    if (querySnapshot.docs.length > 0) {
      await batch.commit();
    }
  }
}
