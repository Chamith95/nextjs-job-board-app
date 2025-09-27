'use client';

import { Job, JobType } from '@/types/job';
import Link from 'next/link';
import { MapPin, ChevronRight } from 'lucide-react';
import Button from './Button';

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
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

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              <Link 
                href={`/jobs/${job.id}`}
                className="hover:text-blue-600 transition-colors duration-200"
              >
                {job.title}
              </Link>
            </h3>
            <p className="text-lg text-gray-700 font-medium">{job.company}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getJobTypeColor(job.jobType)}`}>
            {job.jobType.replace('-', ' ').toUpperCase()}
          </span>
        </div>

        <div className="mb-4">
          <div className="flex items-center text-gray-600 mb-2">
            <MapPin className="w-4 h-4 mr-2" />
            <span>{job.location}</span>
          </div>
          
          {job.salary && (
            <div className="flex items-center text-gray-600">
              <span>{job.salary}</span>
            </div>
          )}
        </div>

        <p className="text-gray-600 mb-4">
          {job.description}
        </p>

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">
            Posted on {new Date(job.postedAt).toLocaleDateString()}
          </span>
          <Link href={`/jobs/${job.id}`}>
            <Button size="sm">
              View Details
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
