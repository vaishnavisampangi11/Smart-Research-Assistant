// src/components/Charts.tsx
import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import Card from './Card';
import { Usage } from '../types';

export function UsageChart({ usage }: { usage: Usage }) {
	return (
		<Card>
			<h3 className="mb-2 text-lg font-medium">Usage Over Time</h3>
			<div className="h-64">
				<ResponsiveContainer width="100%" height="100%">
					<LineChart data={usage.pointsOverTime || []}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="date" />
						<YAxis />
						<Tooltip />
						<Line type="monotone" dataKey="questions" stroke="#3b82f6" />
						<Line type="monotone" dataKey="reports" stroke="#10b981" />
					</LineChart>
				</ResponsiveContainer>
			</div>
		</Card>
	);
}