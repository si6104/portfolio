import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import PropTypes from 'prop-types';

// Wrapper to apply dark mode to skeleton
function SkeletonTheme({ children }) {
  return (
    <div className="[&_.react-loading-skeleton]:!bg-gray-200 dark:[&_.react-loading-skeleton]:!bg-gray-700 [&_.react-loading-skeleton]:after:!bg-gradient-to-r [&_.react-loading-skeleton]:after:!from-gray-200 [&_.react-loading-skeleton]:after:!via-gray-100 [&_.react-loading-skeleton]:after:!to-gray-200 dark:[&_.react-loading-skeleton]:after:!from-gray-700 dark:[&_.react-loading-skeleton]:after:!via-gray-600 dark:[&_.react-loading-skeleton]:after:!to-gray-700">
      {children}
    </div>
  );
}

// Project Card Skeleton
export function ProjectCardSkeleton() {
  return (
    <SkeletonTheme>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        {/* Image placeholder */}
        <Skeleton height={200} className="!rounded-none" />

        <div className="p-6">
          {/* Title */}
          <Skeleton height={24} width="80%" className="mb-3" />

          {/* Description */}
          <Skeleton count={2} className="mb-4" />

          {/* Tech stack badges */}
          <div className="flex flex-wrap gap-2 mb-4">
            <Skeleton width={60} height={24} borderRadius={12} />
            <Skeleton width={80} height={24} borderRadius={12} />
            <Skeleton width={70} height={24} borderRadius={12} />
            <Skeleton width={50} height={24} borderRadius={12} />
          </div>

          {/* Achievements */}
          <div className="space-y-2 mb-4">
            <Skeleton height={16} width="90%" />
            <Skeleton height={16} width="85%" />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <Skeleton width={100} height={36} borderRadius={8} />
            <Skeleton width={80} height={36} borderRadius={8} />
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}

// Skills Section Skeleton
export function SkillsSkeleton() {
  return (
    <SkeletonTheme>
      <div className="space-y-8">
        {[1, 2, 3].map((category) => (
          <div key={category} className="bg-white dark:bg-gray-800 rounded-xl p-6">
            {/* Category header */}
            <div className="flex items-center gap-3 mb-6">
              <Skeleton circle width={40} height={40} />
              <Skeleton height={24} width={150} />
            </div>

            {/* Skills */}
            <div className="space-y-4">
              {[1, 2, 3, 4].map((skill) => (
                <div key={skill}>
                  <div className="flex justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Skeleton width={24} height={24} />
                      <Skeleton width={80} height={16} />
                    </div>
                    <Skeleton width={30} height={16} />
                  </div>
                  <Skeleton height={8} borderRadius={4} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SkeletonTheme>
  );
}

// GitHub Stats Skeleton
export function GitHubSkeleton() {
  return (
    <SkeletonTheme>
      <div className="space-y-6">
        {/* Stats cards */}
        <div className="flex justify-center gap-8">
          {[1, 2, 3].map((stat) => (
            <div key={stat} className="text-center">
              <Skeleton height={40} width={60} className="mb-2" />
              <Skeleton height={16} width={80} />
            </div>
          ))}
        </div>

        {/* Contribution graph placeholder */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
          <Skeleton height={20} width={200} className="mb-4" />
          <Skeleton height={120} borderRadius={8} />
        </div>

        {/* Repository cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((repo) => (
            <div
              key={repo}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700"
            >
              <Skeleton height={20} width="70%" className="mb-2" />
              <Skeleton count={2} height={14} className="mb-3" />
              <div className="flex gap-4">
                <Skeleton width={50} height={16} />
                <Skeleton width={50} height={16} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </SkeletonTheme>
  );
}

// Experience Timeline Skeleton
export function ExperienceSkeleton() {
  return (
    <SkeletonTheme>
      <div className="space-y-8">
        {[1, 2, 3].map((item) => (
          <div key={item} className="flex gap-4">
            {/* Timeline dot */}
            <div className="flex flex-col items-center">
              <Skeleton circle width={16} height={16} />
              <div className="flex-1 w-0.5 bg-gray-200 dark:bg-gray-700 mt-2" />
            </div>

            {/* Content */}
            <div className="flex-1 bg-white dark:bg-gray-800 rounded-xl p-6">
              <div className="flex items-start gap-4 mb-4">
                <Skeleton width={48} height={48} borderRadius={8} />
                <div className="flex-1">
                  <Skeleton height={20} width="60%" className="mb-2" />
                  <Skeleton height={16} width="40%" />
                </div>
              </div>
              <div className="flex gap-4 mb-4">
                <Skeleton width={100} height={14} />
                <Skeleton width={80} height={14} />
              </div>
              <div className="space-y-2">
                <Skeleton height={14} width="95%" />
                <Skeleton height={14} width="90%" />
                <Skeleton height={14} width="85%" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </SkeletonTheme>
  );
}

// Contact Form Skeleton
export function ContactFormSkeleton() {
  return (
    <SkeletonTheme>
      <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
        <div className="space-y-6">
          {/* Name and Email row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Skeleton height={16} width={60} className="mb-2" />
              <Skeleton height={48} borderRadius={8} />
            </div>
            <div>
              <Skeleton height={16} width={50} className="mb-2" />
              <Skeleton height={48} borderRadius={8} />
            </div>
          </div>

          {/* Subject */}
          <div>
            <Skeleton height={16} width={60} className="mb-2" />
            <Skeleton height={48} borderRadius={8} />
          </div>

          {/* Message */}
          <div>
            <Skeleton height={16} width={70} className="mb-2" />
            <Skeleton height={150} borderRadius={8} />
          </div>

          {/* Submit button */}
          <Skeleton height={48} width={150} borderRadius={8} />
        </div>
      </div>
    </SkeletonTheme>
  );
}

// Blog Card Skeleton
export function BlogCardSkeleton() {
  return (
    <SkeletonTheme>
      <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg">
        <Skeleton height={180} className="!rounded-none" />
        <div className="p-5">
          <div className="flex gap-2 mb-3">
            <Skeleton width={60} height={20} borderRadius={10} />
            <Skeleton width={80} height={20} borderRadius={10} />
          </div>
          <Skeleton height={24} width="90%" className="mb-2" />
          <Skeleton count={2} height={14} className="mb-4" />
          <div className="flex justify-between items-center">
            <Skeleton width={80} height={14} />
            <Skeleton width={60} height={14} />
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}

// Generic list of skeletons
export function SkeletonGrid({ count = 6, Component = ProjectCardSkeleton }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(count)].map((_, i) => (
        <Component key={i} />
      ))}
    </div>
  );
}

SkeletonGrid.propTypes = {
  count: PropTypes.number,
  Component: PropTypes.elementType,
};
