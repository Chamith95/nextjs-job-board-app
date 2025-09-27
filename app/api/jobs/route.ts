import { NextRequest, NextResponse } from 'next/server';
import { JobFormData } from '@/types/job';
import { jobStore } from '@/lib/jobStore';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    
    const jobs = jobStore.getAllJobs();
    const totalJobs = jobs.length;
    const totalPages = Math.ceil(totalJobs / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedJobs = jobs.slice(startIndex, endIndex);
    
    return NextResponse.json({
      jobs: paginatedJobs,
      pagination: {
        currentPage: page,
        totalPages,
        totalJobs,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      }
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch jobs' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const jobData: JobFormData = await request.json();

    if (!jobData.title || !jobData.company || !jobData.location || !jobData.jobType || !jobData.description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newJob = jobStore.addJob(jobData);

    return NextResponse.json(newJob, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Failed to create job' },
      { status: 500 }
    );
  }
}
