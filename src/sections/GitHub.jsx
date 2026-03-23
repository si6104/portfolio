import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, ExternalLink, AlertCircle } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import SectionTitle from '../components/SectionTitle';
import { RepoCardSkeleton, StatsSkeleton } from '../components/Skeleton';

const GITHUB_USERNAME = 'si6104';

function GitHub() {
  const [repos, setRepos] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch user data
        const userResponse = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}`
        );

        if (!userResponse.ok) {
          throw new Error('Failed to fetch GitHub data');
        }

        const userData = await userResponse.json();

        // Fetch repositories
        const reposResponse = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
        );

        if (!reposResponse.ok) {
          throw new Error('Failed to fetch repositories');
        }

        const reposData = await reposResponse.json();

        setStats({
          publicRepos: userData.public_repos,
          followers: userData.followers,
          following: userData.following,
        });

        setRepos(reposData);
      } catch (err) {
        console.error('GitHub API Error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  return (
    <SectionWrapper id="github">
      <div className="section-container">
        <SectionTitle
          title="GitHub Activity"
          subtitle="My open source contributions and recent projects"
          highlight="GitHub"
        />

        {/* GitHub Stats */}
        <div
          className="flex justify-center mb-12"
        >
          {loading ? (
            <StatsSkeleton />
          ) : error ? (
            <div className="flex items-center gap-2 text-yellow-600 dark:text-yellow-400">
              <AlertCircle size={20} />
              <span>Unable to load GitHub stats</span>
            </div>
          ) : stats ? (
            <div className="flex gap-8 md:gap-16">
              <StatItem label="Public Repos" value={stats.publicRepos} />
              <StatItem label="Followers" value={stats.followers} />
              <StatItem label="Following" value={stats.following} />
            </div>
          ) : null}
        </div>

        {/* Contribution Graph Placeholder */}
        <div
          className="mb-12"
        >
          <div className="card p-6 overflow-hidden">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Contribution Graph
            </h3>
            <div className="bg-gray-50 dark:bg-dark-300 rounded-lg p-4 overflow-x-auto">
              <img
                src={`https://ghchart.rshah.org/${GITHUB_USERNAME}`}
                alt="GitHub Contribution Graph"
                className="w-full min-w-[600px] dark:invert dark:hue-rotate-180"
                loading="lazy"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `
                    <div class="text-center py-8 text-gray-500 dark:text-gray-400">
                      <p>Contribution graph unavailable</p>
                      <a href="https://github.com/${GITHUB_USERNAME}" target="_blank" rel="noopener noreferrer" class="text-primary-500 hover:underline">
                        View on GitHub
                      </a>
                    </div>
                  `;
                }}
              />
            </div>
          </div>
        </div>

        {/* Repositories Grid */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
            Recent Repositories
          </h3>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <RepoCardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <AlertCircle className="mx-auto text-yellow-500 mb-4" size={48} />
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Unable to load repositories
              </p>
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                View on GitHub
              </a>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {repos.map((repo, index) => (
                <RepoCard key={repo.id} repo={repo} index={index} />
              ))}
            </div>
          )}
        </div>

        {/* View All Button */}
        <div
          className="text-center mt-8"
        >
          <motion.a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            View All Repositories
          </motion.a>
        </div>
      </div>
    </SectionWrapper>
  );
}

function StatItem({ label, value }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="text-center"
    >
      <div className="text-3xl md:text-4xl font-bold gradient-text">
        {value}
      </div>
      <div className="text-gray-600 dark:text-gray-400 text-sm">
        {label}
      </div>
    </motion.div>
  );
}

function RepoCard({ repo, index }) {
  const languageColors = {
    JavaScript: 'bg-yellow-400',
    TypeScript: 'bg-orange-500',
    Python: 'bg-green-500',
    Java: 'bg-red-500',
    HTML: 'bg-orange-500',
    CSS: 'bg-amber-500',
    'C#': 'bg-green-600',
  };

  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -5 }}
      className="card p-6 block group"
    >
      <div className="flex items-start justify-between mb-3">
        <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors truncate flex-1">
          {repo.name}
        </h4>
        <ExternalLink
          size={16}
          className="text-gray-400 group-hover:text-primary-500 transition-colors flex-shrink-0 ml-2"
        />
      </div>

      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
        {repo.description || 'No description available'}
      </p>

      <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
        {repo.language && (
          <div className="flex items-center gap-1">
            <span
              className={`w-3 h-3 rounded-full ${
                languageColors[repo.language] || 'bg-gray-400'
              }`}
            />
            <span>{repo.language}</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          <Star size={14} />
          <span>{repo.stargazers_count}</span>
        </div>
        <div className="flex items-center gap-1">
          <GitFork size={14} />
          <span>{repo.forks_count}</span>
        </div>
      </div>
    </motion.a>
  );
}

export default GitHub;

