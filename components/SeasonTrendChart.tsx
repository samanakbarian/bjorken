import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { SEASON_TREND_DATA } from '../constants';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-bjorkloven-card border border-bjorkloven-border p-3 rounded-lg shadow-xl">
        <p className="text-gray-300 font-medium mb-2">{`Match ${label}`}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
            <span className="text-gray-400">{entry.name}:</span>
            <span className="font-bold text-white">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const SeasonTrendChart: React.FC = () => {
  return (
    <div className="h-[350px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={SEASON_TREND_DATA}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" vertical={false} />
          <XAxis 
            dataKey="match" 
            stroke="#666" 
            tick={{ fill: '#888', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#666" 
            tick={{ fill: '#888', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          
          <Line 
            type="monotone" 
            dataKey="gf" 
            name="Gjorda Mål" 
            stroke="#006534" 
            strokeWidth={3} 
            dot={{ r: 4, fill: '#006534', strokeWidth: 0 }}
            activeDot={{ r: 6, stroke: '#FCE300', strokeWidth: 2 }}
          />
          <Line 
            type="monotone" 
            dataKey="xg" 
            name="Expected Goals (xG)" 
            stroke="#FCE300" 
            strokeWidth={2} 
            strokeDasharray="5 5"
            dot={false}
          />
          <Line 
            type="monotone" 
            dataKey="ga" 
            name="Insläppta Mål" 
            stroke="#ef4444" 
            strokeWidth={1} 
            dot={false}
            opacity={0.7}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SeasonTrendChart;