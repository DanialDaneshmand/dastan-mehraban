"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "فروردین", value: 40 },
  { name: "اردیبهشت", value: 42 },
  { name: "خرداد", value: 30 },
  { name: "تیر", value: 32 },
  { name: "مرداد", value: 31 },
];

export default function VisitsChart() {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <h3 className="text-right mb-4 font-medium text-lg text-[#414A53]">تعداد بازدید در ماه</h3>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="value"
            radius={[10, 10, 0, 0]}
            fill="url(#colorGradient)"
          />
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity={1} />
              <stop offset="100%" stopColor="#fde68a" stopOpacity={1} />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}