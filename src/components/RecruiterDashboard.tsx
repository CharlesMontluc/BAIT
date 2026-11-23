'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getRecruiterJobs, getJobApplications } from '@/lib/firebaseOperations';
import { generateDemoData } from '@/lib/demoData';
import { JobPosting, Application, RecruiterProfile } from '@/types';
import JobListings from './JobListings';
import ApplicantsView from './ApplicantsView';

type TabType = 'jobs' | 'applicants' | 'inbox';

export default function RecruiterDashboard({ recruiter }: { recruiter: RecruiterProfile }) {
  const { logOut } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('jobs');
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [demoDataLoading, setDemoDataLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const jobsData = await getRecruiterJobs(recruiter.email);
      setJobs(jobsData);

      // Load all applications for all recruiter's jobs
      const allApps: Application[] = [];
      for (const job of jobsData) {
        const apps = await getJobApplications(job.id);
        allApps.push(...apps);
      }
      setApplications(allApps);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateDemoData = async () => {
    setDemoDataLoading(true);
    try {
      await generateDemoData();
      await loadData();
    } catch (error) {
      console.error('Error generating demo data:', error);
    } finally {
      setDemoDataLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">InternMatch</h1>
            <p className="text-sm text-gray-600">
              {recruiter.company} • {recruiter.name}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleGenerateDemoData}
              disabled={demoDataLoading}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {demoDataLoading ? 'Generating...' : 'Generate Demo Data'}
            </button>
            <button
              onClick={logOut}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 flex gap-8">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`py-4 font-medium border-b-2 transition ${
              activeTab === 'jobs'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Job Postings ({jobs.length})
          </button>
          <button
            onClick={() => setActiveTab('applicants')}
            className={`py-4 font-medium border-b-2 transition ${
              activeTab === 'applicants'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Applicants ({applications.length})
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
            {activeTab === 'jobs' && (
              <JobListings
                jobs={jobs}
                recruiter={recruiter}
                onJobCreated={loadData}
              />
            )}

            {activeTab === 'applicants' && (
              <ApplicantsView
                applications={applications}
                jobs={jobs}
                onStatusChange={loadData}
              />
            )}

            {activeTab === 'inbox' && (
              <div className="text-center py-12 text-gray-600">
                Messaging feature coming soon
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
