'use client';

import { useState } from 'react';
import { JobFormData, JobType } from '@/types/job';
import { useJobs } from '@/contexts/JobContext';
import { useRouter } from 'next/navigation';
import Button from './Button';
import { Input, Select, Textarea } from './FormInputs';

export default function JobForm() {
  const { addJob } = useJobs();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<JobFormData>>({});

  const [formData, setFormData] = useState<JobFormData>({
    title: '',
    company: '',
    location: '',
    jobType: JobType.FULL_TIME,
    description: '',
    requirements: '',
    salary: '',
  });

  const validateForm = (): boolean => {
    const newErrors: Partial<JobFormData> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Job title is required';
    }

    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Job description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      await addJob(formData);
      router.push('/');
    } catch (error) {
      console.error('Error adding job:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    if (errors[name as keyof JobFormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Add New Job</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            id="title"
            name="title"
            label="Job Title *"
            value={formData.title}
            onChange={handleChange}
            error={errors.title}
          />

          <Input
            id="company"
            name="company"
            label="Company *"
            value={formData.company}
            onChange={handleChange}
            error={errors.company}
          />

          <Input
            id="location"
            name="location"
            label="Location *"
            value={formData.location}
            onChange={handleChange}
            error={errors.location}
          />

          <Select
            id="jobType"
            name="jobType"
            label="Job Type *"
            value={formData.jobType}
            onChange={handleChange}
            options={[
              { value: JobType.FULL_TIME, label: 'Full Time' },
              { value: JobType.PART_TIME, label: 'Part Time' },
              { value: JobType.CONTRACT, label: 'Contract' },
              { value: JobType.INTERNSHIP, label: 'Internship' },
            ]}
          />

          <Textarea
            id="description"
            name="description"
            label="Job Description *"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the role, responsibilities, and what the candidate will be doing..."
            error={errors.description}
          />

          <Textarea
            id="requirements"
            name="requirements"
            label="Requirements"
            rows={3}
            value={formData.requirements}
            onChange={handleChange}
            placeholder="List the required skills, experience, and qualifications..."
          />

          <Input
            id="salary"
            name="salary"
            label="Salary Range"
            value={formData.salary}
            onChange={handleChange}
          />

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push('/')}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              isLoading={isSubmitting}
            >
              {isSubmitting ? 'Adding Job...' : 'Add Job'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
