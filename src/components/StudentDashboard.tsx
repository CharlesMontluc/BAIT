'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getAllJobPostings, getStudentApplications } from '@/lib/firebaseOperations';
import { JobPosting, Application, StudentProfile } from '@/types';
import JobCard from './JobCard';
import ApplicationsView from './ApplicationsView';
import InboxView from './InboxView';

type TabType = 'browse' | 'applications' | 'inbox';

export default function StudentDashboard({ student }: { student: StudentProfile }) {
  const { logOut } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('browse');
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [jobsData, appsData] = await Promise.all([
        getAllJobPostings(),
        getStudentApplications(student.email),
      ]);
      setJobs(jobsData);
      setApplications(appsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">InternMatch</h1>
            <p className="text-sm text-gray-600">Welcome, {student.name}</p>
          </div>
          <button
            onClick={logOut}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 flex gap-8">
          <button
            onClick={() => setActiveTab('browse')}
            className={`py-4 font-medium border-b-2 transition ${
              activeTab === 'browse'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Browse Jobs
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`py-4 font-medium border-b-2 transition ${
              activeTab === 'applications'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            My Applications ({applications.length})
          </button>
          <button
            onClick={() => setActiveTab('inbox')}
            className={`py-4 font-medium border-b-2 transition ${
              activeTab === 'inbox'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Inbox
          </button>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            {activeTab === 'browse' && (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {jobs.length === 0 ? (
                  <p className="text-gray-600">No jobs available at the moment</p>
                ) : (
                  jobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      onApplicationSuccess={loadData}
                      isApplied={applications.some((app) => app.jobId === job.id)}
                    />
                  ))
                )}
              </div>
            )}

            {activeTab === 'applications' && (
              <ApplicationsView applications={applications} jobs={jobs} student={student} />
            )}

            {activeTab === 'inbox' && (
              <InboxView applications={applications} jobs={jobs} student={student} />
            )}
          </>
        )}
      </main>
    </div>
  );
}
