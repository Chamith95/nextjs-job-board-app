'use client';

import { useEffect, useCallback, useRef } from 'react';
import { useJobs } from '@/contexts/JobContext';
import { LoaderCircle } from 'lucide-react';
import JobCard from '@/components/JobCard';
import FilterComponent from '@/components/FilterComponent';
import Button from '@/components/Button';

export default function Home() {
  const { state, fetchJobs, loadMoreJobs, updateFilters, getFilteredJobs } = useJobs();
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetchJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 

  const handleObserver = useCallback((entries: IntersectionObserverEntry[]) => {
    const target = entries[0];
    if (target.isIntersecting && state.pagination?.hasNextPage && !state.loadingMore) {
      loadMoreJobs();
    }
  }, [state.pagination?.hasNextPage, state.loadingMore, loadMoreJobs]);

  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(handleObserver, {
      threshold: 0.1,
      rootMargin: '10px',
    });

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [handleObserver]);

  const filteredJobs = getFilteredJobs();

  if (state.loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <LoaderCircle className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading jobs...</p>
        </div>
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Jobs</h2>
          <p className="text-gray-600 mb-4">{state.error}</p>
          <Button onClick={() => fetchJobs()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Your Next Career Opportunity</h1>
          <p className="text-lg text-gray-600">
            Discover amazing job opportunities from top companies around the world.
          </p>
        </div>

        <FilterComponent
          onFiltersChange={updateFilters}
          currentFilters={state.filters}
        />

        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-gray-900">
              Available Jobs ({filteredJobs.length})
            </h2>
          </div>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Jobs Found</h3>
              <Button onClick={() => updateFilters({})}>
                Clear Filters
              </Button>
          </div>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
            
            {/* Infinite scroll trigger */}
            {state.pagination?.hasNextPage && (
              <div ref={loadMoreRef} className="flex justify-center py-8">
                {state.loadingMore ? (
                  <div className="flex items-center space-x-2 text-gray-600">
                    <LoaderCircle className="animate-spin h-5 w-5" />
                    <span>Loading more jobs...</span>
                  </div>
                ) : (
                  <div className="text-gray-500 text-sm">
                    Scroll down to load more jobs
                  </div>
                )}
              </div>
            )}
            
            {!state.pagination?.hasNextPage && filteredJobs.length > 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>You&apos;ve reached the end of the job listings</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}