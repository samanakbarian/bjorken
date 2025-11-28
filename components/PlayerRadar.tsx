import React, { useState } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { PLAYERS } from '../constants';
import { PlayerStats } from '../types';

const normalizeData = (player: PlayerStats) => {
  // Hardcoded max values for normalization logic just for visualization
  // In a real app, calculate these based on league max or team max
  return [
    { subject: 'Mål', A: player.goals * 5, fullMark: 100 }, // Scaled roughly
    { subject: 'Assist', A: player.assists * 4, fullMark: 100 },
    { subject: 'Corsi %', A: player.corsi_pct, fullMark: 100 },
    { subject: 'Tid på is', A: parseInt(player.toi_avg) * 3, fullMark: 100 }, // Rough minute scaling
    { subject: 'Hits', A: (player.hits || 0) * 3, fullMark: 100 },
    { subject: 'Block', A: (player.blocks || 0) * 4, fullMark: 100 },
  ];
};

const PlayerRadar: React.FC = () => {
  const [player1] = useState(PLAYERS[0]); // Forward
  const [player2] = useState(PLAYERS[1]); // Defender

  const data1 = normalizeData(player1);
  const data2 = normalizeData(player2);

  const mergedData = data1.map((d, i) => ({
    subject: d.subject,
    A: d.A,
    B: data2[i].A,
    fullMark: 100
  }));

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4 px-2">
        <div className="flex items-center gap-2">
           <span className="w-3 h-3 rounded-full bg-bjorkloven-yellow"></span>
           <span className="text-sm text-gray-300">{player1.name} ({player1.position})</span>
        </div>
        <div className="flex items-center gap-2">
           <span className="w-3 h-3 rounded-full bg-bjorkloven-green"></span>
           <span className="text-sm text-gray-300">{player2.name} ({player2.position})</span>
        </div>
      </div>
      
      <div className="h-[300px] w-full flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={mergedData}>
            <PolarGrid stroke="#2a2a2a" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 11 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            
            <Radar
              name={player1.name}
              dataKey="A"
              stroke="#FCE300"
              strokeWidth={2}
              fill="#FCE300"
              fillOpacity={0.3}
            />
            <Radar
              name={player2.name}
              dataKey="B"
              stroke="#006534"
              strokeWidth={2}
              fill="#006534"
              fillOpacity={0.3}
            />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PlayerRadar;