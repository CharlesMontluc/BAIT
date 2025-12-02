'use client';

import { useState, useEffect } from 'react';
import { Application, JobPosting, StudentProfile } from '@/types';
import { getStudentApplications, updateApplicationStatus, getUserProfile } from '@/lib/firebaseOperations';
import { updateDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import StudentProfileModal from './StudentProfileModal';

interface ApplicantsViewProps {
  applications: Application[];
  jobs: JobPosting[];
  onStatusChange: () => void;
}

export default function ApplicantsView({
  applications,
  jobs,
  onStatusChange,
}: ApplicantsViewProps) {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [expandedApp, setExpandedApp] = useState<string | null>(null);
  const [studentProfiles, setStudentProfiles] = useState<Record<string, StudentProfile>>({});
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [statusUpdating, setStatusUpdating] = useState<Record<string, boolean>>({});

  const jobsForFilter = Array.from(new Set(applications.map((app) => app.jobId)));
  const filteredApps = selectedJob
    ? applications.filter((app) => app.jobId === selectedJob)
    : applications;

  // Sort by fit score descending
  const sortedApps = [...filteredApps].sort((a, b) => b.fitScore - a.fitScore);

  useEffect(() => {
    loadStudentProfiles();
  }, [applications]);

  const loadStudentProfiles = async () => {
    const profiles: Record<string, StudentProfile> = {};
    for (const app of applications) {
      if (!profiles[app.studentId]) {
        try {
          const profile = await getUserProfile(app.studentId);
          if (profile && profile.role === 'student') {
            profiles[app.studentId] = profile as StudentProfile;
          }
        } catch (error) {
          console.error(`Error loading profile for ${app.studentId}:`, error);
        }
      }
    }
    setStudentProfiles(profiles);
  };

  const handleStatusChange = async (appId: string, newStatus: Application['status']) => {
    setStatusUpdating((prev) => ({ ...prev, [appId]: true }));
    try {
      await updateApplicationStatus(appId, newStatus);
      onStatusChange();
    } catch (error) {
      console.error('Error updating status:', error);
    } finally {
      setStatusUpdating((prev) => ({ ...prev, [appId]: false }));
    }
  };

  const getJobTitle = (jobId: string) => {
    const job = jobs.find((j) => j.id === jobId);
    return job?.title || 'Unknown Job';
  };

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    interview: 'bg-blue-100 text-blue-800',
    offered: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };

  const fitScoreColor = (score: number) => {
    if (score >= 85) return 'text-green-600';
    if (score >= 70) return 'text-blue-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (applications.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No applications yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Job Filter */}
      {jobsForFilter.length > 1 && (
        <div className="bg-white rounded-lg shadow p-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Job:</label>
          <select
            value={selectedJob || ''}
            onChange={(e) => setSelectedJob(e.target.value || null)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">All Jobs ({applications.length})</option>
            {jobsForFilter.map((jobId) => {
              const appCount = applications.filter((app) => app.jobId === jobId).length;
              return (
                <option key={jobId} value={jobId}>
                  {getJobTitle(jobId)} ({appCount})
                </option>
              );
            })}
          </select>
        </div>
      )}

      {/* Applicants List */}
      <div className="space-y-3">
        {sortedApps.length === 0 ? (
          <p className="text-gray-600">No applicants for this job</p>
        ) : (
          sortedApps.map((app) => {
            const student = studentProfiles[app.studentId];
            return (
              <div key={app.id} className="bg-white rounded-lg shadow p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-lg font-semibold text-blue-600">
                          {student?.name?.charAt(0) || '?'}
                        </span>
                      </div>
                      <div>
                        <button
                          onClick={() => {
                            setSelectedStudentId(app.studentId);
                            setShowProfileModal(true);
                          }}
                          className="text-lg font-bold text-blue-600 hover:underline"
                        >
                          {student?.name || 'Unknown Student'}
                        </button>
                        <p className="text-sm text-gray-600">{student?.email}</p>
                        <p className="text-xs text-gray-500">
                          Applied: {new Date(app.appliedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {expandedApp === app.id && student && (
                      <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                        <div>
                          <p className="text-sm font-semibold text-gray-700">Location:</p>
                          <p className="text-sm text-gray-600">{student.location}</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-700">Skills:</p>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {student.skills.map((skill, idx) => (
                              <span
                                key={idx}
                                className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-700">Preferred Roles:</p>
                          <p className="text-sm text-gray-600">
                            {student.preferredRoles.join(', ')}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <div className="text-right">
                      <p className={`text-2xl font-bold ${fitScoreColor(app.fitScore)}`}>
                        {app.fitScore}%
                      </p>
                      <p className="text-xs text-gray-600">Fit Score</p>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        statusColors[app.status]
                      }`}
                    >
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setExpandedApp(expandedApp === app.id ? null : app.id)}
                        className="text-sm px-3 py-1 border border-gray-300 rounded hover:bg-gray-50"
                      >
                        {expandedApp === app.id ? 'Hide' : 'Show'} Details
                      </button>
                    </div>
                  </div>
                </div>

                {expandedApp === app.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
                    {(['pending', 'interview', 'offered', 'rejected'] as const).map((status) => (
                      <button
                        key={status}
                        onClick={() => handleStatusChange(app.id, status)}
                        disabled={statusUpdating[app.id] || app.status === status}
                        className={`px-3 py-1 text-sm rounded transition ${
                          app.status === status
                            ? 'bg-gray-200 text-gray-600 cursor-not-allowed'
                            : 'border border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Student Profile Modal */}
      {showProfileModal && selectedStudentId && studentProfiles[selectedStudentId] && (
        <StudentProfileModal
          student={studentProfiles[selectedStudentId]}
          onClose={() => setShowProfileModal(false)}
        />
      )}
    </div>
  );
}
