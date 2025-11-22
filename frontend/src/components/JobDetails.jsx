import { useState, useEffect } from 'react';
import { X, CheckCircle, XCircle, Clock, Loader, ExternalLink } from 'lucide-react';

const statusConfig = {
  success: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-900/30' },
  failure: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-900/30' },
  cancelled: { icon: XCircle, color: 'text-gray-400', bg: 'bg-gray-800' },
  in_progress: { icon: Loader, color: 'text-yellow-400', bg: 'bg-yellow-900/30', animate: true },
  queued: { icon: Clock, color: 'text-blue-400', bg: 'bg-blue-900/30' },
  pending: { icon: Clock, color: 'text-gray-400', bg: 'bg-gray-800' },
};

function formatDuration(startTime, endTime) {
  if (!startTime) return 'Not started';
  
  const start = new Date(startTime);
  const end = endTime ? new Date(endTime) : new Date();
  const diffMs = end - start;
  
  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`;
  }
  return `${seconds}s`;
}

export default function JobDetails({ job, onClose }) {
  if (!job) return null;

  const status = job.conclusion || job.status;
  const config = statusConfig[status] || statusConfig.pending;
  const StatusIcon = config.icon;

  return (
    <div className="w-96 bg-gray-900 border-l border-gray-800 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <h3 className="font-medium text-white truncate">{job.name}</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-800 rounded transition-colors"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Status */}
      <div className={`mx-4 mt-4 p-3 rounded-lg ${config.bg} border border-gray-700`}>
        <div className="flex items-center gap-2">
          <StatusIcon className={`w-5 h-5 ${config.color} ${config.animate ? 'animate-spin' : ''}`} />
          <span className={`font-medium capitalize ${config.color}`}>
            {job.conclusion || job.status}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 space-y-3">
        <div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">Duration</div>
          <div className="text-sm text-white mt-1">
            {formatDuration(job.started_at, job.completed_at)}
          </div>
        </div>

        <div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">Runner</div>
          <div className="text-sm text-white mt-1">
            {job.runner_name || 'GitHub-hosted'}
          </div>
        </div>

        {job.html_url && (
          <a
            href={job.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300"
          >
            View on GitHub
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>

      {/* Steps */}
      <div className="flex-1 overflow-y-auto border-t border-gray-800">
        <div className="p-4">
          <h4 className="text-sm font-medium text-gray-400 mb-3">Steps</h4>
          <div className="space-y-2">
            {job.steps?.map((step, index) => {
              const stepStatus = step.conclusion || step.status;
              const stepConfig = statusConfig[stepStatus] || statusConfig.pending;
              const StepIcon = stepConfig.icon;

              return (
                <div
                  key={step.number || index}
                  className="flex items-start gap-2 p-2 rounded bg-gray-800/50"
                >
                  <StepIcon
                    className={`w-4 h-4 mt-0.5 ${stepConfig.color} ${stepConfig.animate ? 'animate-spin' : ''}`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-white truncate">{step.name}</div>
                    {step.started_at && (
                      <div className="text-xs text-gray-500">
                        {formatDuration(step.started_at, step.completed_at)}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {(!job.steps || job.steps.length === 0) && (
              <div className="text-sm text-gray-500 text-center py-4">
                No steps available
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
