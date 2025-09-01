'use client'

import React from 'react';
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

// Define the Transaction interface
interface Transaction {
  id: number;
  description: string;
  amount: number;
  category: string;
  date: string;
  time: string;
}

// Recent Transactions Component
const RecentTransactions: React.FC = () => {
  const transactions: Transaction[] = [
    { id: 1, description: 'Grocery Store', amount: -85.50, category: 'Food', date: 'Today', time: '2:30 PM' },
    { id: 2, description: 'Salary Deposit', amount: 3200.00, category: 'Income', date: 'Yesterday', time: '9:00 AM' },
    { id: 3, description: 'Gas Station', amount: -45.20, category: 'Transport', date: 'Yesterday', time: '5:15 PM' },
    { id: 4, description: 'Netflix Subscription', amount: -15.99, category: 'Entertainment', date: '2 days ago', time: '11:30 AM' },
    { id: 5, description: 'Coffee Shop', amount: -12.75, category: 'Food', date: '2 days ago', time: '8:45 AM' },
  ];

  const getCategoryColor = (category: string): string => {
    const colors: { [key: string]: string } = {
      Food: 'bg-orange-100 text-orange-800',
      Income: 'bg-green-100 text-green-800',
      Transport: 'bg-blue-100 text-blue-800',
      Entertainment: 'bg-purple-100 text-purple-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800">Recent Transactions</h3>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {transactions.map((transaction: Transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{transaction.description}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(transaction.category)}`}>
                        {transaction.category}
                      </span>
                      <span className="text-gray-500 text-sm">{transaction.date} • {transaction.time}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${
                  transaction.amount > 0 ? 'text-green-600' : 'text-gray-800'
                }`}>
                  {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 text-blue-600 hover:text-blue-700 font-medium text-sm py-2 hover:bg-blue-50 rounded-lg transition-all">
          View All Transactions
        </button>
      </div>
    </div>
  );
};

export default RecentTransactions;