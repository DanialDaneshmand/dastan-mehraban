import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const roleData = [
  { name: 'کاربر عادی', value: 32, color: '#82ca9d' }, // سبز
  { name: 'رئیس شعبه', value: 24, color: '#febc4b' }, // نارنجی/زرد
  { name: 'معاون', value: 20, color: '#ff6b6b' },    // قرمز/صورتی
  { name: 'مددکار', value: 10, color: '#6495ed' },   // آبی روشن
  { name: 'مدیر انبار', value: 8, color: '#5f768d' }, // سرمه‌ای/خاکستری
];

const RoleDistributionChart = () => {
  return (
    <div className="w-full  bg-white h-full p-6 rounded-xl shadow-sm border border-gray-100" dir="rtl">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[#414A53] font-bold text-lg">توزیع نقش های کاربری</h3>
        <button className="text-gray-400 hover:text-gray-600">
          <span className="text-sm ml-1">بیشتر</span>
          <i className="inline-block border-t border-r border-gray-400 w-2 h-2 -rotate-45 mb-0.5"></i>
        </button>
      </div>

      <div className="relative h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={roleData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={85}
              paddingAngle={5}
              dataKey="value"
              startAngle={90}
              endAngle={450}
            >
              {roleData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-gray-500 text-xs font-medium">تعداد کاربران</span>
          <span className="text-gray-800 font-bold text-lg">{100} نفر</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-y-3 mt-4 px-2">
        {roleData.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <span 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: item.color }}
            ></span>
            <span className="text-gray-600 text-xs">
               %{item.value} {item.name} 
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoleDistributionChart;