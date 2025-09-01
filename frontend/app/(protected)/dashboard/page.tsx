
import React from 'react'

import * as Icon from 'lucide-react';
import BudgetOverview from '@/components/dashboard/overview/BugdetOverview';
import RecentTransactions from '@/components/dashboard/overview/RecentTransation';
import StatsCard from '@/components/dashboard/overview/StatsCard';
interface StatsCardProps {
  title: string;
  value: string | number;
  change: string;
  changeType: string;
  icon: keyof typeof Icon;
  color: string;
}


const DashboardOverview = () => {
        const statsData: StatsCardProps[] = [
        {
            title: 'Total Balance',
            value: '$12,450.00',
            change: '+12.5%',
            changeType: 'increase',
            icon: 'Wallet',
            color: 'bg-green-500'
        },
        {
            title: 'Monthly Expenses',
            value: '$3,280.50',
            change: '+8.2%',
            changeType: 'increase',
            icon: 'CreditCard',
            color: 'bg-red-500'
        },
        {
            title: 'Monthly Income',
            value: '$5,200.00',
            change: '+5.1%',
            changeType: 'increase',
            icon: 'TrendingUp',
            color: 'bg-blue-500'
        },
        {
            title: 'Savings Goal',
            value: '$8,750.00',
            change: '+15.3%',
            changeType: 'increase',
            icon: 'Target',
            color: 'bg-purple-500'
        }
    ];

    return (
        <div>
         
                {/* Welcome Section */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">
                        Good morning, John! 👋
                    </h1>
                    <p className="text-gray-600">
                        Here's what's happening with your finances today.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {statsData.map((stat, index) => (
                        <StatsCard 
                        key={index} 
                        change={stat.change} 
                        changeType={stat.changeType}
                        color={stat.color}
                        title={stat.title}
                        icon={stat.icon}
                        value={stat.value} 
                        />
                    ))}
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Recent Transactions */}
                    <div className="lg:col-span-2">
                        <RecentTransactions />
                    </div>

                    {/* Sidebar Content */}
                    <div className="space-y-6">
                        {/* Budget Overview */}
                        <BudgetOverview />


                    </div>
                </div>
           
        </div>
    )
}

export default DashboardOverview