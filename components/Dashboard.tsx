import React from 'react';
import { KPI_DATA } from '../constants';
import KPICard from './KPICard';
import MatchTable from './MatchTable';
import SeasonTrendChart from './SeasonTrendChart';
import PlayerRadar from './PlayerRadar';
import TeamStatsGrid from './TeamStatsGrid';
import { ArrowRight } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <main className="flex-1 space-y-8 p-4 md:p-8 pt-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-white">Dashboard</h2>
        <div className="flex items-center space-x-2">
           <span className="text-sm text-gray-400">Säsong 24/25</span>
          <button className="bg-bjorkloven-green hover:bg-bjorkloven-green/90 text-white text-sm font-medium h-9 px-4 py-2 rounded-md transition-colors shadow-lg shadow-bjorkloven-green/20">
            Ladda ner rapport
          </button>
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {KPI_DATA.map((kpi, idx) => (
          <KPICard key={idx} metric={kpi} />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Trend Analysis Chart */}
        <div className="col-span-4 rounded-xl border border-bjorkloven-border bg-bjorkloven-card p-6 shadow-sm">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-white">Säsongstrend</h3>
            <p className="text-sm text-gray-500">Målproduktion vs Expected Goals (xG)</p>
          </div>
          <SeasonTrendChart />
        </div>

        {/* Player Comparison Radar */}
        <div className="col-span-3 rounded-xl border border-bjorkloven-border bg-bjorkloven-card p-6 shadow-sm">
           <div className="mb-4 flex justify-between items-start">
            <div>
                <h3 className="text-lg font-semibold text-white">Spelarjämförelse</h3>
                <p className="text-sm text-gray-500">Nyckelspelare Head-to-Head</p>
            </div>
          </div>
          <PlayerRadar />
        </div>
      </div>

      {/* Aggregated Team Stats */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4 px-1">Total Säsongsstatistik</h3>
        <TeamStatsGrid />
      </div>

      {/* Match History Table */}
      <div className="rounded-xl border border-bjorkloven-border bg-bjorkloven-card shadow-sm">
        <div className="p-6 border-b border-bjorkloven-border flex justify-between items-center">
            <div>
                <h3 className="text-lg font-semibold text-white">Matchhistorik</h3>
                <p className="text-sm text-gray-500">Senaste 5 matcherna</p>
            </div>
            <button 
              onClick={() => onNavigate('matches')}
              className="text-bjorkloven-yellow hover:text-yellow-300 text-sm font-medium flex items-center gap-1 transition-colors"
            >
                Visa alla <ArrowRight className="h-4 w-4" />
            </button>
        </div>
        <MatchTable />
      </div>
    </main>
  );
};

export default Dashboard;