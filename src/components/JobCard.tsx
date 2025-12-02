'use client';

import { useState } from 'react';
import { JobPosting } from '@/types';
import { createApplication } from '@/lib/firebaseOperations';
import { useAuth } from '@/contexts/AuthContext';

interface JobCardProps {
  job: JobPosting;
  onApplicationSuccess: () => void;
  isApplied: boolean;
}

export default function JobCard({ job, onApplicationSuccess, isApplied }: JobCardProps) {
  const { userProfile } = useAuth();
  const [isApplying, setIsApplying] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const handleApply = async () => {
    if (!userProfile || userProfile.role !== 'student') return;

    setIsApplying(true);
    try {
      const fitScore = 85; // Placeholder
      await createApplication({
        jobId: job.id,
        studentId: userProfile.email,
        recruiterId: job.recruiterId,
        status: 'pending',
        fitScore,
      });
      onApplicationSuccess();
    } catch (error) {
      console.error('Error applying:', error);
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
          <p className="text-sm text-gray-600">{job.company}</p>
        </div>
        <span className="text-xs font-semibold text-white bg-blue-600 px-3 py-1 rounded-full">
          {job.duration}
        </span>
      </div>

      <p className="text-gray-700 text-sm mb-3 line-clamp-2">{job.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {job.requirements.slice(0, 3).map((req, idx) => (
          <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
            {req}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
        <span>📍 {job.location}</span>
        {job.stipend && <span>💰 {job.stipend}</span>}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
        >
          View Details
        </button>
        <button
          onClick={handleApply}
          disabled={isApplied || isApplying}
          className={`flex-1 px-4 py-2 rounded-lg text-white font-medium transition ${
            isApplied
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isApplying ? 'Applying...' : isApplied ? 'Applied' : 'Apply Now'}
        </button>
      </div>

      {showDetails && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="space-y-2 text-sm">
            <p className="text-gray-900 font-semibold">Full Description:</p>
            <p className="text-gray-700">{job.description}</p>
            <p className="text-gray-900 font-semibold mt-3">Requirements:</p>
            <ul className="list-disc list-inside text-gray-700">
              {job.requirements.map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
