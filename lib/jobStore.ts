import { Job, JobFormData } from '@/types/job';
import { mockJobs } from './mockData';

class JobStore {
  private jobs: Job[] = [...mockJobs];

  getAllJobs(): Job[] {
    return this.jobs;
  }

  getJobById(id: string): Job | undefined {
    return this.jobs.find(job => job.id === id);
  }

  addJob(jobData: JobFormData): Job {
    const newJob: Job = {
      id: (this.jobs.length + 1).toString(),
      ...jobData,
      postedAt: new Date().toISOString().split('T')[0],
    };

    this.jobs.unshift(newJob); 
    return newJob;
  }
}

export const jobStore = new JobStore();
