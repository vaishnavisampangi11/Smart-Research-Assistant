// src/components/SourceMap.tsx
import React from 'react';
import ReactFlow, { Background, Controls, MiniMap, Node, Edge } from 'reactflow';
import 'reactflow/dist/style.css';
import { Report } from '../types';
import Card from './Card';

export default function SourceMap({ report }: { report: Report }) {
	const insightNodes: Node[] = report.answer.keyTakeaways.map((t, i) => ({
		id: `insight_${i}`,
		data: { label: t },
		position: { x: 100, y: i * 100 },
		style: { width: 260 },
	}));
	const sourceNodes: Node[] = report.citations.map((c, i) => ({
		id: `source_${i}`,
		data: { label: c.source },
		position: { x: 500, y: i * 100 },
		style: { width: 200, background: '#f1f5f9' },
	}));
	const edges: Edge[] = report.citations.map((c, i) => ({
		id: `e_${i}`,
		source: `insight_${i % insightNodes.length}`,
		target: `source_${i}`,
		type: 'smoothstep',
	}));

	return (
		<Card className="h-[420px]">
			<h3 className="mb-2 text-lg font-medium">Source Transparency Map</h3>
			<div className="h-[360px] rounded-md border">
				<ReactFlow nodes={[...insightNodes, ...sourceNodes]} edges={edges} fitView>
					<MiniMap />
					<Controls />
					<Background />
				</ReactFlow>
			</div>
		</Card>
	);
}