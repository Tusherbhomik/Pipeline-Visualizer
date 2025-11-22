import { Handle, Position } from '@xyflow/react';
import { CheckCircle, XCircle, Clock, Loader, Circle } from 'lucide-react';

const statusConfig = {
  success: {
    icon: CheckCircle,
    bgColor: 'bg-green-900/50',
    borderColor: 'border-green-500',
    textColor: 'text-green-400',
    iconColor: 'text-green-400',
  },
  failure: {
    icon: XCircle,
    bgColor: 'bg-red-900/50',
    borderColor: 'border-red-500',
    textColor: 'text-red-400',
    iconColor: 'text-red-400',
  },
  cancelled: {
    icon: XCircle,
    bgColor: 'bg-gray-800',
    borderColor: 'border-gray-500',
    textColor: 'text-gray-400',
    iconColor: 'text-gray-400',
  },
  in_progress: {
    icon: Loader,
    bgColor: 'bg-yellow-900/50',
    borderColor: 'border-yellow-500',
    textColor: 'text-yellow-400',
    iconColor: 'text-yellow-400',
    animate: true,
  },
  queued: {
    icon: Clock,
    bgColor: 'bg-blue-900/50',
    borderColor: 'border-blue-500',
    textColor: 'text-blue-400',
    iconColor: 'text-blue-400',
  },
  pending: {
    icon: Circle,
    bgColor: 'bg-gray-800',
    borderColor: 'border-gray-600',
    textColor: 'text-gray-400',
    iconColor: 'text-gray-500',
  },
  skipped: {
    icon: Circle,
    bgColor: 'bg-gray-800',
    borderColor: 'border-gray-600',
    textColor: 'text-gray-500',
    iconColor: 'text-gray-500',
  },
};

export function WorkflowNode({ data }) {
  const config = statusConfig[data.status] || statusConfig.pending;
  const Icon = config.icon;

  return (
    <div
      className={`px-4 py-3 rounded-lg border-2 ${config.bgColor} ${config.borderColor} min-w-[180px]`}
    >
      <Handle type="target" position={Position.Top} className="!bg-gray-500" />
      
      <div className="flex items-center gap-2">
        <Icon
          className={`w-5 h-5 ${config.iconColor} ${config.animate ? 'animate-spin' : ''}`}
        />
        <div>
          <div className={`font-medium ${config.textColor}`}>{data.label}</div>
          {data.conclusion && (
            <div className="text-xs text-gray-400 capitalize">{data.conclusion}</div>
          )}
        </div>
      </div>
      
      {data.duration && (
        <div className="mt-2 text-xs text-gray-500">{data.duration}</div>
      )}
      
      <Handle type="source" position={Position.Bottom} className="!bg-gray-500" />
    </div>
  );
}

export function JobNode({ data }) {
  const config = statusConfig[data.status] || statusConfig.pending;
  const Icon = config.icon;

  return (
    <div
      className={`px-3 py-2 rounded-md border ${config.bgColor} ${config.borderColor} min-w-[150px] cursor-pointer hover:brightness-110 transition-all`}
      onClick={data.onClick}
    >
      <Handle type="target" position={Position.Top} className="!bg-gray-500 !w-2 !h-2" />
      
      <div className="flex items-center gap-2">
        <Icon
          className={`w-4 h-4 ${config.iconColor} ${config.animate ? 'animate-spin' : ''}`}
        />
        <span className={`text-sm ${config.textColor}`}>{data.label}</span>
      </div>
      
      {data.duration && (
        <div className="mt-1 text-xs text-gray-500">{data.duration}</div>
      )}
      
      <Handle type="source" position={Position.Bottom} className="!bg-gray-500 !w-2 !h-2" />
    </div>
  );
}

export function StepNode({ data }) {
  const config = statusConfig[data.status] || statusConfig.pending;
  const Icon = config.icon;

  return (
    <div
      className={`px-2 py-1.5 rounded border ${config.bgColor} ${config.borderColor} min-w-[120px]`}
    >
      <Handle type="target" position={Position.Top} className="!bg-gray-500 !w-1.5 !h-1.5" />
      
      <div className="flex items-center gap-1.5">
        <Icon
          className={`w-3 h-3 ${config.iconColor} ${config.animate ? 'animate-spin' : ''}`}
        />
        <span className={`text-xs ${config.textColor} truncate max-w-[100px]`}>
          {data.label}
        </span>
      </div>
      
      <Handle type="source" position={Position.Bottom} className="!bg-gray-500 !w-1.5 !h-1.5" />
    </div>
  );
}

export const nodeTypes = {
  workflow: WorkflowNode,
  job: JobNode,
  step: StepNode,
};
