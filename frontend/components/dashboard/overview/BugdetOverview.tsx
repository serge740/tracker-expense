'use client'

import React, { useState } from 'react';
import { 
  DollarSign, 
  Menu, 
  X, 
  Home, 
  CreditCard, 
  TrendingUp, 
  PieChart, 
  Settings, 
  Bell, 
  Search, 
  User,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Target,
  Calendar
} from 'lucide-react';

// Define the Budget interface
interface Budget {
  category: string;
  spent: number;
  budget: number;
  color: string;
}

// Budget Overview Component
const BudgetOverview: React.FC = () => {
  const budgets: Budget[] = [
    { category: 'Food', spent: 650, budget: 800, color: 'bg-orange-500' },
    { category: 'Transport', spent: 320, budget: 400, color: 'bg-blue-500' },
    { category: 'Entertainment', spent: 180, budget: 200, color: 'bg-purple-500' },
    { category: 'Shopping', spent: 890, budget: 600, color: 'bg-red-500' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800">Budget Overview</h3>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {budgets.map((budget: Budget) => {
            const percentage: number = (budget.spent / budget.budget) * 100;
            const isOverBudget: boolean = percentage > 100;
            
            return (
              <div key={budget.category} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-800">{budget.category}</span>
                  <span className="text-sm text-gray-600">
                    ${budget.spent} / ${budget.budget}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isOverBudget ? 'bg-red-500' : budget.color
                    }`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs">
                  <span className={`font-medium ${
                    isOverBudget ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {percentage.toFixed(1)}% used
                  </span>
                  {isOverBudget && (
                    <span className="text-red-600 font-medium">
                      ${(budget.spent - budget.budget).toFixed(2)} over budget
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <button className="w-full mt-4 text-blue-600 hover:text-blue-700 font-medium text-sm py-2 hover:bg-blue-50 rounded-lg transition-all">
          Manage Budgets
        </button>
      </div>
    </div>
  );
};

export default BudgetOverview;