import React from 'react';
import { MATCH_HISTORY } from '../constants';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const MatchTable: React.FC = () => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left text-gray-400">
        <thead className="text-xs uppercase bg-bjorkloven-dark/50 text-gray-300 border-b border-bjorkloven-border">
          <tr>
            <th scope="col" className="px-6 py-3">Datum</th>
            <th scope="col" className="px-6 py-3">Motståndare</th>
            <th scope="col" className="px-6 py-3 text-center">Resultat</th>
            <th scope="col" className="px-6 py-3 text-center">Score</th>
            <th scope="col" className="px-6 py-3 text-center">xG (Diff)</th>
            <th scope="col" className="px-6 py-3 text-center">Corsi %</th>
            <th scope="col" className="px-6 py-3 text-right">Skott</th>
          </tr>
        </thead>
        <tbody>
          {MATCH_HISTORY.map((match, index) => {
            const isWin = match.result === 'W';
            const xGDiff = (match.xg_for - match.xg_against).toFixed(2);
            const positiveXG = parseFloat(xGDiff) > 0;

            return (
              <tr 
                key={match.id} 
                className={`border-b border-bjorkloven-border hover:bg-white/5 transition-colors ${index % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.02]'}`}
              >
                <td className="px-6 py-4 font-medium whitespace-nowrap">{match.date}</td>
                <td className="px-6 py-4 font-bold text-white tracking-wide">{match.opponent}</td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    isWin ? 'bg-green-900/40 text-green-400 border border-green-800' : 'bg-red-900/40 text-red-400 border border-red-800'
                  }`}>
                    {match.result}
                  </span>
                </td>
                <td className="px-6 py-4 text-center font-mono text-white">
                  {match.score}
                </td>
                <td className="px-6 py-4 text-center">
                   <div className="flex items-center justify-center gap-1">
                      <span className={positiveXG ? 'text-green-400' : 'text-red-400'}>
                         {parseFloat(xGDiff) > 0 ? '+' : ''}{xGDiff}
                      </span>
                      {positiveXG ? <ArrowUpRight className="w-3 h-3 text-green-500"/> : <ArrowDownRight className="w-3 h-3 text-red-500"/>}
                   </div>
                </td>
                <td className="px-6 py-4 text-center">
                   <div className="w-full bg-gray-700 rounded-full h-1.5 mt-1 max-w-[60px] mx-auto">
                      <div 
                        className={`h-1.5 rounded-full ${match.corsi_for_pct > 50 ? 'bg-bjorkloven-yellow' : 'bg-gray-500'}`} 
                        style={{ width: `${match.corsi_for_pct}%` }}
                      ></div>
                   </div>
                   <span className="text-xs text-gray-500 mt-1 block">{match.corsi_for_pct}%</span>
                </td>
                <td className="px-6 py-4 text-right font-mono text-gray-300">
                  {match.shots_for}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default MatchTable;