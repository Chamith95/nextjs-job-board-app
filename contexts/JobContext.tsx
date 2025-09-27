'use client';

import React, { createContext, useContext, useReducer, ReactNode, useCallback, useRef } from 'react';
import { Job, JobFormData, JobFilters } from '@/types/job';

interface JobState {
  jobs: Job[];
  filters: JobFilters;
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  pagination: {
    currentPage: number;
    totalPages: number;
    totalJobs: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  } | null;
}

type JobAction =
  | { type: 'SET_JOBS'; payload: { jobs: Job[]; pagination: JobState['pagination'] } }
  | { type: 'ADD_MORE_JOBS'; payload: { jobs: Job[]; pagination: JobState['pagination'] } }
  | { type: 'ADD_JOB'; payload: Job }
  | { type: 'SET_FILTERS'; payload: JobFilters }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_LOADING_MORE'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

const initialState: JobState = {
  jobs: [],
  filters: {},
  loading: false,
  loadingMore: false,
  error: null,
  pagination: null,
};

function jobReducer(state: JobState, action: JobAction): JobState {
  switch (action.type) {
    case 'SET_JOBS':
      return { 
        ...state, 
        jobs: action.payload.jobs, 
        pagination: action.payload.pagination,
        loading: false 
      };
    case 'ADD_MORE_JOBS':
      return { 
        ...state, 
        jobs: [...state.jobs, ...action.payload.jobs], 
        pagination: action.payload.pagination,
        loadingMore: false 
      };
    case 'ADD_JOB':
      return { ...state, jobs: [action.payload, ...state.jobs] };
    case 'SET_FILTERS':
      return { ...state, filters: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_LOADING_MORE':
      return { ...state, loadingMore: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false, loadingMore: false };
    default:
      return state;
  }
}

interface JobContextType {
  state: JobState;
  dispatch: React.Dispatch<JobAction>;
  addJob: (jobData: JobFormData) => Promise<void>;
  fetchJobs: (page?: number) => Promise<void>;
  loadMoreJobs: () => Promise<void>;
  updateFilters: (filters: JobFilters) => void;
  getFilteredJobs: () => Job[];
}

const JobContext = createContext<JobContextType | undefined>(undefined);

export function JobProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(jobReducer, initialState);
  const isLoadingRef = useRef(false);

  const addJob = useCallback(async (jobData: JobFormData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const response = await fetch('/api/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(jobData),
      });

      if (!response.ok) {
        throw new Error('Failed to add job');
      }

      const newJob = await response.json();
      dispatch({ type: 'ADD_JOB', payload: newJob });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'An error occurred' });
    }
  }, []);

  const fetchJobs = useCallback(async (page: number = 1) => {
    if (isLoadingRef.current) {
      return;
    }
    
    try {
      isLoadingRef.current = true;
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const response = await fetch(`/api/jobs?page=${page}&limit=6`);
      if (!response.ok) {
        throw new Error('Failed to fetch jobs');
      }

      const data = await response.json();
      dispatch({ type: 'SET_JOBS', payload: { jobs: data.jobs, pagination: data.pagination } });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'An error occurred' });
    } finally {
      isLoadingRef.current = false;
    }
  }, []);

  const loadMoreJobs = useCallback(async () => {
    if (!state.pagination?.hasNextPage || state.loadingMore) {
      return;
    }
    
    try {
      dispatch({ type: 'SET_LOADING_MORE', payload: true });
      
      const nextPage = state.pagination.currentPage + 1;
      const response = await fetch(`/api/jobs?page=${nextPage}&limit=6`);
      if (!response.ok) {
        throw new Error('Failed to fetch more jobs');
      }

      const data = await response.json();
      dispatch({ type: 'ADD_MORE_JOBS', payload: { jobs: data.jobs, pagination: data.pagination } });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'An error occurred' });
    }
  }, [state.pagination, state.loadingMore]);

  const updateFilters = useCallback((filters: JobFilters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  }, []);

  const getFilteredJobs = useCallback(() => {
    let filteredJobs = state.jobs;

    if (state.filters.jobType) {
      filteredJobs = filteredJobs.filter(job => job.jobType === state.filters.jobType);
    }

    if (state.filters.location) {
      filteredJobs = filteredJobs.filter(job => 
        job.location.toLowerCase().includes(state.filters.location!.toLowerCase())
      );
    }

    if (state.filters.company) {
      filteredJobs = filteredJobs.filter(job => 
        job.company.toLowerCase().includes(state.filters.company!.toLowerCase())
      );
    }

    return filteredJobs;
  }, [state.jobs, state.filters]);

  const value: JobContextType = {
    state,
    dispatch,
    addJob,
    fetchJobs,
    loadMoreJobs,
    updateFilters,
    getFilteredJobs,
  };

  return (
    <JobContext.Provider value={value}>
      {children}
    </JobContext.Provider>
  );
}

export function useJobs() {
  const context = useContext(JobContext);
  if (context === undefined) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
}
