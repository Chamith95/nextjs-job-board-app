'use client';

import { useState } from 'react';
import { JobFilters, JobType } from '@/types/job';
import { Input, Select } from './FormInputs';

interface FilterComponentProps {
  onFiltersChange: (filters: JobFilters) => void;
  currentFilters: JobFilters;
}

export default function FilterComponent({ onFiltersChange, currentFilters }: FilterComponentProps) {
  const [filters, setFilters] = useState<JobFilters>(currentFilters);

  const handleFilterChange = (key: keyof JobFilters, value: string) => {
    const newFilters = {
      ...filters,
      [key]: value || undefined,
    };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {};
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const hasActiveFilters = Object.values(filters).some(value => value && value.trim() !== '');

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Filter Jobs</h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            Clear Filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Select
          id="jobType"
          label="Job Type"
          value={filters.jobType || ''}
          onChange={(e) => handleFilterChange('jobType', e.target.value)}
          options={[
            { value: '', label: 'All Types' },
            { value: JobType.FULL_TIME, label: 'Full Time' },
            { value: JobType.PART_TIME, label: 'Part Time' },
            { value: JobType.CONTRACT, label: 'Contract' },
            { value: JobType.INTERNSHIP, label: 'Internship' },
          ]}
        />

        <Input
          id="location"
          label="Location"
          value={filters.location || ''}
          onChange={(e) => handleFilterChange('location', e.target.value)}
        />

        <Input
          id="company"
          label="Company"
          value={filters.company || ''}
          onChange={(e) => handleFilterChange('company', e.target.value)}
        />
      </div>
    </div>
  );
}
