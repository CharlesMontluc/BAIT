'use client';

import { Application, JobPosting, StudentProfile } from '@/types';

interface ApplicationsViewProps {
  applications: Application[];
  jobs: JobPosting[];
  student: StudentProfile;
}

export default function ApplicationsView({
  applications,
  jobs,
  student,
}: ApplicationsViewProps) {
  const getJobForApp = (jobId: string) => jobs.find((j) => j.id === jobId);

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    interview: 'bg-blue-100 text-blue-800',
    offered: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };

  if (applications.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-2">No applications yet</p>
        <p className="text-sm text-gray-500">Browse jobs and apply to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {applications.map((app) => {
        const job = getJobForApp(app.jobId);
        if (!job) return null;

        return (
          <div key={app.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                <p className="text-sm text-gray-600">{job.company}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColors[app.status]}`}>
                {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
              </span>
            </div>
            <div className="mt-4 flex justify-between items-center text-sm text-gray-600">
              <span>Applied: {new Date(app.appliedAt).toLocaleDateString()}</span>
              <span>Fit Score: {app.fitScore}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
