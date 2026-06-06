"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "فروردین", value: 30 },
  { name: "اردیبهشت", value: 35 },
  { name: "خرداد", value: 32 },
  { name: "تیر", value: 42 },
  { name: "مرداد", value: 38 },
  { name: "شهریور", value: 48 },
];

export default function SignupChart() {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <h3 className="text-right mb-4 font-medium text-lg text-[#414A53]">روند ثبت‌نام</h3>

      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
            </linearGradient>
          </defs>

          <Area
            type="monotone"
            dataKey="value"
            stroke="#f59e0b"
            fill="url(#areaGradient)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}