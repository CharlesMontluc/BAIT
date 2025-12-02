import {
  collection,
  doc,
  setDoc,
  getDoc,
  query,
  where,
  getDocs,
  updateDoc,
  addDoc,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import {
  StudentProfile,
  RecruiterProfile,
  JobPosting,
  Application,
  Message,
  UserProfile,
} from '@/types';

// User Profile Operations
export async function createStudentProfile(profile: Omit<StudentProfile, 'id' | 'createdAt' | 'updatedAt'>): Promise<StudentProfile> {
  const docRef = doc(collection(db, 'users'), profile.email);
  const now = new Date();
  const newProfile: StudentProfile = {
    ...profile,
    id: docRef.id,
    createdAt: now,
    updatedAt: now,
  };
  await setDoc(docRef, {
    ...newProfile,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return newProfile;
}

export async function createRecruiterProfile(profile: Omit<RecruiterProfile, 'id' | 'createdAt' | 'updatedAt'>): Promise<RecruiterProfile> {
  const docRef = doc(collection(db, 'users'), profile.email);
  const now = new Date();
  const newProfile: RecruiterProfile = {
    ...profile,
    id: docRef.id,
    createdAt: now,
    updatedAt: now,
  };
  await setDoc(docRef, {
    ...newProfile,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return newProfile;
}

export async function getUserProfile(email: string): Promise<UserProfile | null> {
  const docRef = doc(db, 'users', email);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    const data = docSnap.data();
    return {
      ...data,
      id: docSnap.id,
      createdAt: data.createdAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    } as UserProfile;
  }
  return null;
}

export async function updateUserProfile(email: string, updates: Partial<UserProfile>): Promise<void> {
  const docRef = doc(db, 'users', email);
  await updateDoc(docRef, {
    ...updates,
    updatedAt: serverTimestamp(),
  });
}

// Job Posting Operations
export async function createJobPosting(job: Omit<JobPosting, 'id' | 'postedAt' | 'updatedAt'>): Promise<JobPosting> {
  const docRef = await addDoc(collection(db, 'jobs'), {
    ...job,
    postedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    isActive: true,
  });
  const newJob: JobPosting = {
    ...job,
    id: docRef.id,
    postedAt: new Date(),
    updatedAt: new Date(),
    isActive: true,
  };
  return newJob;
}

export async function getJobPosting(jobId: string): Promise<JobPosting | null> {
  const docRef = doc(db, 'jobs', jobId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    const data = docSnap.data();
    return {
      ...data,
      id: docSnap.id,
      postedAt: data.postedAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    } as JobPosting;
  }
  return null;
}

export async function getAllJobPostings(): Promise<JobPosting[]> {
  const q = query(collection(db, 'jobs'), where('isActive', '==', true));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      postedAt: data.postedAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    } as JobPosting;
  });
}

export async function getRecruiterJobs(recruiterId: string): Promise<JobPosting[]> {
  const q = query(collection(db, 'jobs'), where('recruiterId', '==', recruiterId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      postedAt: data.postedAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    } as JobPosting;
  });
}

export async function updateJobPosting(jobId: string, updates: Partial<JobPosting>): Promise<void> {
  const docRef = doc(db, 'jobs', jobId);
  await updateDoc(docRef, {
    ...updates,
    updatedAt: serverTimestamp(),
  });
}

// Application Operations
export async function createApplication(application: Omit<Application, 'id' | 'appliedAt' | 'updatedAt'>): Promise<Application> {
  const docRef = await addDoc(collection(db, 'applications'), {
    ...application,
    appliedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  const newApp: Application = {
    ...application,
    id: docRef.id,
    appliedAt: new Date(),
    updatedAt: new Date(),
  };
  return newApp;
}

export async function getApplication(appId: string): Promise<Application | null> {
  const docRef = doc(db, 'applications', appId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    const data = docSnap.data();
    return {
      ...data,
      id: docSnap.id,
      appliedAt: data.appliedAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    } as Application;
  }
  return null;
}

export async function getJobApplications(jobId: string): Promise<Application[]> {
  const q = query(collection(db, 'applications'), where('jobId', '==', jobId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      appliedAt: data.appliedAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    } as Application;
  });
}

export async function getStudentApplications(studentId: string): Promise<Application[]> {
  const q = query(collection(db, 'applications'), where('studentId', '==', studentId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      appliedAt: data.appliedAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    } as Application;
  });
}

export async function updateApplicationStatus(appId: string, status: Application['status']): Promise<void> {
  const docRef = doc(db, 'applications', appId);
  await updateDoc(docRef, {
    status,
    updatedAt: serverTimestamp(),
  });
}

// Messaging Operations
export async function sendMessage(message: Omit<Message, 'id' | 'createdAt'>): Promise<Message> {
  const docRef = await addDoc(collection(db, 'messages'), {
    ...message,
    createdAt: serverTimestamp(),
  });
  const newMessage: Message = {
    ...message,
    id: docRef.id,
    createdAt: new Date(),
  };
  return newMessage;
}

export async function getApplicationMessages(applicationId: string): Promise<Message[]> {
  const q = query(collection(db, 'messages'), where('applicationId', '==', applicationId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs
    .map((doc) => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        createdAt: data.createdAt?.toDate() || new Date(),
      } as Message;
    })
    .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
}
