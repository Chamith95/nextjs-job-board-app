'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Job, JobType } from '@/types/job';
import { Building2, MapPin, DollarSign, AlertCircle, ArrowLeft } from 'lucide-react';
import Button from '@/components/Button';

export default function JobDetailPage() {
  const params = useParams();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/jobs/${params.id}`);
        
        if (!response.ok) {
          throw new Error('Job not found');
        }

        const jobData = await response.json();
        setJob(jobData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchJob();
    }
  }, [params.id]);

  const getJobTypeColor = (jobType: JobType) => {
    switch (jobType) {
      case JobType.FULL_TIME:
        return 'bg-green-100 text-green-800';
      case JobType.PART_TIME:
        return 'bg-blue-100 text-blue-800';
      case JobType.CONTRACT:
        return 'bg-purple-100 text-purple-800';
      case JobType.INTERNSHIP:
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading job details...</p>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 mb-4">
            <AlertCircle className="w-12 h-12 mx-auto" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Job Not Found</h2>
          <p className="text-gray-600 mb-4">{error || 'No Job Found'}</p>
          <Link href="/">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Jobs
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-12 text-white">
            <div className="flex items-center justify-between mb-4">
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${getJobTypeColor(job.jobType)}`}>
                {job.jobType.replace('-', ' ').toUpperCase()}
              </span>
              <span className="text-blue-100">
                Posted on {new Date(job.postedAt).toLocaleDateString()}
              </span>
            </div>
            <h1 className="text-4xl font-bold mb-4">{job.title}</h1>
            <div className="flex items-center space-x-6 text-blue-100">
              <div className="flex items-center">
                <Building2 className="w-5 h-5 mr-2" />
                <span className="text-xl font-semibold">{job.company}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                <span>{job.location}</span>
              </div>
            </div>
            {job.salary && (
              <div className="mt-4 flex items-center">
                <DollarSign className="w-5 h-5 mr-2" />
                <span className="text-xl font-semibold">{job.salary}</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="px-8 py-8">
            <div className="prose max-w-none">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Job Description</h2>
              <div className="text-gray-700 leading-relaxed mb-8">
                {job.description.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>

              {job.requirements && (
                <>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">Requirements</h2>
                  <div className="text-gray-700 leading-relaxed mb-8">
                    {job.requirements.split('\n').map((requirement, index) => (
                      <p key={index} className="mb-2">
                        {requirement}
                      </p>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Apply Button */}
            <div className="border-t border-gray-200 pt-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Apply?</h3>
                  <p className="text-gray-600">
                    Click the button below to apply for this position.
                  </p>
                </div>
                <Button size="lg">
                  Apply Now
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8">
          <Link href="/">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Jobs
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
