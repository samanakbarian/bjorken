import React from 'react';
import { TEAM_SEASON_STATS } from '../constants';
import { Target, Share2, Crosshair, Clock, Shield, Percent } from 'lucide-react';

const TeamStatsGrid: React.FC = () => {
  const stats = [
    { label: "Mål Totalt", value: TEAM_SEASON_STATS.goalsFor, icon: Target, color: "text-green-500" },
    { label: "Assists", value: TEAM_SEASON_STATS.assists, icon: Share2, color: "text-blue-400" },
    { label: "Skott på mål", value: TEAM_SEASON_STATS.shotsOnGoal, icon: Crosshair, color: "text-bjorkloven-yellow" },
    { label: "Utvisn. (min)", value: TEAM_SEASON_STATS.pim, icon: Clock, color: "text-orange-400" },
    { label: "Räddningar", value: TEAM_SEASON_STATS.saves, icon: Shield, color: "text-gray-300" },
    { label: "Räddnings %", value: `${TEAM_SEASON_STATS.savePercentage}%`, icon: Percent, color: "text-purple-400" },
  ];

  return (
    <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
      {stats.map((stat, index) => (
        <div key={index} className="flex flex-col items-center justify-center p-4 rounded-xl border border-bjorkloven-border bg-bjorkloven-card transition-all hover:bg-white/[0.02]">
          <div className={`p-2 rounded-full bg-white/5 mb-3 ${stat.color}`}>
            <stat.icon className="h-5 w-5" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">{stat.value}</span>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider mt-1">{stat.label}</span>
        </div>
      ))}
    </div>
  );
};

export default TeamStatsGrid;