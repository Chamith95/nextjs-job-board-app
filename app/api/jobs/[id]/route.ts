import { NextRequest, NextResponse } from 'next/server';
import { jobStore } from '@/lib/jobStore';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const job = jobStore.getJobById(params.id);
    
    if (!job) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(job);
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch job' },
      { status: 500 }
    );
  }
}
