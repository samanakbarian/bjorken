import React from 'react';
import { KPIMetric } from '../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KPICardProps {
  metric: KPIMetric;
}

const KPICard: React.FC<KPICardProps> = ({ metric }) => {
  const isUp = metric.trend === 'up';
  const isDown = metric.trend === 'down';
  
  // Logic: In sports stats, sometimes 'up' is good (Points), sometimes bad (GAA).
  // Assuming 'up' is visually green/positive here for simplicity based on mock data context.
  
  return (
    <div className="rounded-xl border border-bjorkloven-border bg-bjorkloven-card p-6 shadow-sm transition-all hover:border-bjorkloven-green/50 hover:shadow-md hover:shadow-bjorkloven-green/10">
      <div className="flex items-center justify-between space-y-0 pb-2">
        <p className="text-sm font-medium text-gray-400">{metric.label}</p>
        {isUp && <TrendingUp className="h-4 w-4 text-bjorkloven-green" />}
        {isDown && <TrendingDown className="h-4 w-4 text-red-500" />}
        {metric.trend === 'neutral' && <Minus className="h-4 w-4 text-gray-500" />}
      </div>
      <div className="flex items-baseline justify-between pt-2">
        <div className="text-2xl font-bold text-white">{metric.value}</div>
        {metric.change && (
          <div className={`text-xs font-medium ${isUp ? 'text-bjorkloven-green' : isDown ? 'text-red-500' : 'text-gray-500'}`}>
            {metric.change}
          </div>
        )}
      </div>
      {metric.description && (
        <p className="mt-1 text-xs text-gray-500">{metric.description}</p>
      )}
    </div>
  );
};

export default KPICard;