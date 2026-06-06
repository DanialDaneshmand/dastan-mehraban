import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

const data = [
  { name: 'آباده', madadju: 145, "مددکار": 58 },
  { name: 'شیراز', madadju: 98, "مددکار": 38 },
  { name: 'فسا', madadju: 85, "مددکار": 34 },
  { name: 'جهرم', madadju: 75, "مددکار": 30 },
  { name: 'داراب', madadju: 65, "مددکار": 25 },
  { name: 'لار', madadju: 55, "مددکار": 22 },
];

const BranchChart = () => {
  return (
    <div className="w-full bg-white h-full p-6 rounded-xl shadow-sm border border-gray-100" dir="rtl">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-[#414A53] font-bold text-lg">آمار شعب (مددکاران و مددجویان) - فارس</h3>
        <button className="flex items-center text-gray-400 text-sm hover:text-blue-600 transition-colors">
          بیشتر
          <svg className="w-4 h-4 mr-1 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
            barGap={8}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#9ca3af', fontSize: 12, fontFamily: 'Vazirmatn' }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#9ca3af', fontSize: 12 }} 
              domain={[0, 160]}
              ticks={[0, 40, 80, 120, 160]}
            />
            <Tooltip 
              cursor={{ fill: '#f9fafb' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', direction: 'rtl' }}
            />

            <Bar 
              dataKey="مددکار" 
              fill="#6b7280" 
              radius={[4, 4, 0, 0]} 
              barSize={24} 
            />

            <Bar 
              dataKey="madadju" 
              fill="#fbbf24" 
              radius={[6, 6, 0, 0]} 
              barSize={24} 
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BranchChart;