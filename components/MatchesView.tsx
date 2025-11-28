import React from 'react';
import MatchTable from './MatchTable';
import { Calendar, Filter } from 'lucide-react';

const MatchesView: React.FC = () => {
  return (
    <main className="flex-1 space-y-8 p-4 md:p-8 pt-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-white">Matcher</h2>
        <div className="flex items-center space-x-2">
           <button className="flex items-center gap-2 bg-bjorkloven-card border border-bjorkloven-border hover:bg-white/5 text-gray-300 text-sm font-medium h-9 px-4 py-2 rounded-md transition-colors">
            <Filter className="h-4 w-4" />
            Filtrera
          </button>
          <button className="flex items-center gap-2 bg-bjorkloven-green hover:bg-bjorkloven-green/90 text-white text-sm font-medium h-9 px-4 py-2 rounded-md transition-colors shadow-lg shadow-bjorkloven-green/20">
            <Calendar className="h-4 w-4" />
            Säsong 24/25
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-bjorkloven-border bg-bjorkloven-card shadow-sm">
        <div className="p-6 border-b border-bjorkloven-border">
          <h3 className="text-lg font-semibold text-white">Spelschema & Resultat</h3>
          <p className="text-sm text-gray-500">Alla spelade och kommande matcher</p>
        </div>
        <MatchTable />
      </div>
    </main>
  );
};

export default MatchesView;