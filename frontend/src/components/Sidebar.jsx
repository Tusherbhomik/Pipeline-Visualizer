import { useState, useEffect } from 'react';
import { 
  GitBranch, 
  Folder, 
  ChevronRight, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Loader,
  Search
} from 'lucide-react';
import { github } from '../services/api';

const statusIcons = {
  success: <CheckCircle className="w-4 h-4 text-green-400" />,
  failure: <XCircle className="w-4 h-4 text-red-400" />,
  cancelled: <XCircle className="w-4 h-4 text-gray-400" />,
  in_progress: <Loader className="w-4 h-4 text-yellow-400 animate-spin" />,
  queued: <Clock className="w-4 h-4 text-blue-400" />,
  pending: <Clock className="w-4 h-4 text-gray-400" />,
};

export default function Sidebar({ 
  onSelectRun, 
  selectedRepo, 
  setSelectedRepo,
  selectedRun 
}) {
  const [repos, setRepos] = useState([]);
  const [workflows, setWorkflows] = useState([]);
  const [runs, setRuns] = useState([]);
  const [loading, setLoading] = useState({ repos: true, workflows: false, runs: false });
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedWorkflow, setExpandedWorkflow] = useState(null);

  // Load repos on mount
  useEffect(() => {
    const loadRepos = async () => {
      try {
        const data = await github.getRepos();
        setRepos(data);
      } catch (error) {
        console.error('Failed to load repos:', error);
      } finally {
        setLoading(prev => ({ ...prev, repos: false }));
      }
    };
    loadRepos();
  }, []);

  // Load workflows when repo is selected
  useEffect(() => {
    if (!selectedRepo) {
      setWorkflows([]);
      setRuns([]);
      return;
    }

    const loadWorkflowsAndRuns = async () => {
      setLoading(prev => ({ ...prev, workflows: true, runs: true }));
      try {
        const [workflowData, runsData] = await Promise.all([
          github.getWorkflows(selectedRepo.owner, selectedRepo.name),
          github.getWorkflowRuns(selectedRepo.owner, selectedRepo.name),
        ]);
        setWorkflows(workflowData.workflows || []);
        setRuns(runsData.workflow_runs || []);
      } catch (error) {
        console.error('Failed to load workflows:', error);
      } finally {
        setLoading(prev => ({ ...prev, workflows: false, runs: false }));
      }
    };
    loadWorkflowsAndRuns();
  }, [selectedRepo]);

  const filteredRepos = repos.filter(repo =>
    repo.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="w-80 bg-gray-900 border-r border-gray-800 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <GitBranch className="w-5 h-5" />
          Pipeline Visualizer
        </h2>
      </div>

      {/* Search */}
      <div className="p-3 border-b border-gray-800">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search repositories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {!selectedRepo ? (
          // Repo list
          <div className="p-2">
            {loading.repos ? (
              <div className="flex items-center justify-center py-8">
                <Loader className="w-6 h-6 text-blue-400 animate-spin" />
              </div>
            ) : (
              <div className="space-y-1">
                {filteredRepos.map(repo => (
                  <button
                    key={repo.id}
                    onClick={() => setSelectedRepo(repo)}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors text-left"
                  >
                    <Folder className="w-4 h-4 text-gray-400" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-white truncate">{repo.name}</div>
                      {repo.description && (
                        <div className="text-xs text-gray-500 truncate">{repo.description}</div>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                  </button>
                ))}
                {filteredRepos.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    No repositories found
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          // Workflow runs
          <div>
            {/* Back button */}
            <button
              onClick={() => setSelectedRepo(null)}
              className="w-full flex items-center gap-2 px-4 py-3 border-b border-gray-800 hover:bg-gray-800 transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-gray-400 rotate-180" />
              <span className="text-sm text-gray-400">Back to repos</span>
            </button>

            {/* Repo info */}
            <div className="px-4 py-3 border-b border-gray-800">
              <h3 className="font-medium text-white">{selectedRepo.name}</h3>
              <p className="text-xs text-gray-500">{selectedRepo.full_name}</p>
            </div>

            {/* Workflow runs */}
            <div className="p-2">
              {loading.runs ? (
                <div className="flex items-center justify-center py-8">
                  <Loader className="w-6 h-6 text-blue-400 animate-spin" />
                </div>
              ) : runs.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No workflow runs found</p>
                  <p className="text-xs mt-1">Add a GitHub Actions workflow to get started</p>
                </div>
              ) : (
                <div className="space-y-1">
                  {runs.map(run => (
                    <button
                      key={run.id}
                      onClick={() => onSelectRun(run)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${
                        selectedRun?.id === run.id
                          ? 'bg-blue-900/50 border border-blue-700'
                          : 'hover:bg-gray-800'
                      }`}
                    >
                      {statusIcons[run.status] || statusIcons[run.conclusion] || statusIcons.pending}
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-white truncate">{run.name}</div>
                        <div className="text-xs text-gray-500">
                          {run.head_branch} • {formatDate(run.created_at)}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
