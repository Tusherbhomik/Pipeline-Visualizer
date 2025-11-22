import { useState, useCallback, useMemo } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { nodeTypes } from './PipelineNodes';

function formatDuration(startTime, endTime) {
  if (!startTime) return null;
  
  const start = new Date(startTime);
  const end = endTime ? new Date(endTime) : new Date();
  const diffMs = end - start;
  
  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`;
  }
  return `${seconds}s`;
}

function buildPipelineGraph(jobs, onJobClick) {
  const nodes = [];
  const edges = [];
  
  if (!jobs || jobs.length === 0) {
    return { nodes, edges };
  }

  // Group jobs by their dependencies to create layers
  const jobMap = new Map(jobs.map(job => [job.name, job]));
  
  // Calculate positions
  const nodeWidth = 180;
  const nodeHeight = 60;
  const horizontalGap = 50;
  const verticalGap = 80;
  
  // Simple layout: arrange jobs vertically
  jobs.forEach((job, index) => {
    const x = 100;
    const y = index * (nodeHeight + verticalGap);
    
    nodes.push({
      id: `job-${job.id}`,
      type: 'job',
      position: { x, y },
      data: {
        label: job.name,
        status: job.status,
        conclusion: job.conclusion,
        duration: formatDuration(job.started_at, job.completed_at),
        onClick: () => onJobClick?.(job),
      },
    });
    
    // Add edges based on job dependencies or sequential order
    if (index > 0) {
      edges.push({
        id: `edge-${jobs[index - 1].id}-${job.id}`,
        source: `job-${jobs[index - 1].id}`,
        target: `job-${job.id}`,
        animated: job.status === 'in_progress',
        style: { stroke: '#6b7280' },
      });
    }
  });
  
  return { nodes, edges };
}

export default function PipelineVisualizer({ jobs, onJobClick, selectedRun }) {
  const { nodes: initialNodes, edges: initialEdges } = useMemo(
    () => buildPipelineGraph(jobs, onJobClick),
    [jobs, onJobClick]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update nodes when jobs change
  useMemo(() => {
    const { nodes: newNodes, edges: newEdges } = buildPipelineGraph(jobs, onJobClick);
    setNodes(newNodes);
    setEdges(newEdges);
  }, [jobs, onJobClick, setNodes, setEdges]);

  if (!jobs || jobs.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        <div className="text-center">
          <p className="text-lg">No jobs to display</p>
          <p className="text-sm mt-2">Select a workflow run to visualize its pipeline</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full">
      {selectedRun && (
        <div className="absolute top-4 left-4 z-10 bg-gray-800/90 px-4 py-2 rounded-lg border border-gray-700">
          <h3 className="font-medium text-white">{selectedRun.name}</h3>
          <p className="text-sm text-gray-400">
            {selectedRun.head_branch} • {selectedRun.head_sha?.substring(0, 7)}
          </p>
        </div>
      )}
      
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.5}
        maxZoom={2}
      >
        <Background color="#374151" gap={20} />
        <Controls className="!bg-gray-800 !border-gray-700 !rounded-lg" />
      </ReactFlow>
    </div>
  );
}
