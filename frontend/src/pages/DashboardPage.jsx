import { useState, useCallback } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import PipelineVisualizer from '../components/PipelineVisualizer';
import JobDetails from '../components/JobDetails';
import { github } from '../services/api';
import { Loader } from 'lucide-react';

export default function DashboardPage() {
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [selectedRun, setSelectedRun] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleSelectRun = useCallback(async (run) => {
    setSelectedRun(run);
    setSelectedJob(null);
    setLoading(true);

    try {
      const jobsData = await github.getRunJobs(
        selectedRepo.owner,
        selectedRepo.name,
        run.id
      );
      setJobs(jobsData.jobs || []);
    } catch (error) {
      console.error('Failed to load jobs:', error);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, [selectedRepo]);

  const handleRefresh = useCallback(async () => {
    if (!selectedRun || !selectedRepo) return;

    setIsRefreshing(true);
    try {
      const jobsData = await github.getRunJobs(
        selectedRepo.owner,
        selectedRepo.name,
        selectedRun.id
      );
      setJobs(jobsData.jobs || []);
    } catch (error) {
      console.error('Failed to refresh:', error);
    } finally {
      setIsRefreshing(false);
    }
  }, [selectedRun, selectedRepo]);

  const handleJobClick = useCallback((job) => {
    setSelectedJob(job);
  }, []);

  return (
    <div className="h-screen bg-gray-950 flex flex-col">
      <Header onRefresh={selectedRun ? handleRefresh : null} isRefreshing={isRefreshing} />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          selectedRepo={selectedRepo}
          setSelectedRepo={(repo) => {
            setSelectedRepo(repo);
            setSelectedRun(null);
            setJobs([]);
            setSelectedJob(null);
          }}
          selectedRun={selectedRun}
          onSelectRun={handleSelectRun}
        />

        {/* Main content */}
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 relative">
            {loading ? (
              <div className="h-full flex items-center justify-center">
                <Loader className="w-8 h-8 text-blue-400 animate-spin" />
              </div>
            ) : (
              <PipelineVisualizer
                jobs={jobs}
                onJobClick={handleJobClick}
                selectedRun={selectedRun}
              />
            )}
          </div>

          {selectedJob && (
            <JobDetails job={selectedJob} onClose={() => setSelectedJob(null)} />
          )}
        </div>
      </div>
    </div>
  );
}
