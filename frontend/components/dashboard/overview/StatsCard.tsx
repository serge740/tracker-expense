'use client'

import React from 'react';
import * as Icon from 'lucide-react';

// Define props interface for StatsCard
interface StatsCardProps {
  title: string;
  value: string | number;
  change: string;
  changeType: string;
  icon: keyof typeof Icon;
  color: string;
}

// Stats Card Component
const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, changeType, icon, color }) => {
  const ArrowUpRight = Icon['ArrowUpRight'] as React.ComponentType<{ className?: string }>;
  const ArrowDownRight = Icon['ArrowDownRight'] as React.ComponentType<{ className?: string }>;
  const StatsIcon = Icon[icon] as React.ComponentType<{ className?: string }>;

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
          <div className="flex items-center gap-1 mt-2">
            {changeType === 'increase' ? (
              <ArrowUpRight className="w-4 h-4 text-green-600" />
            ) : (
              <ArrowDownRight className="w-4 h-4 text-red-600" />
            )}
            <span className={`text-sm font-medium ${
              changeType === 'increase' ? 'text-green-600' : 'text-red-600'
            }`}>
              {change}
            </span>
            <span className="text-gray-500 text-sm">vs last month</span>
          </div>
        </div>
        <div className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center`}>
          <StatsIcon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;