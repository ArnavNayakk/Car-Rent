import React from "react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

const data = [
  { month: "May", current: 120000, last: 90000 },
  { month: "Jun", current: 180000, last: 110000 },
  { month: "Jul", current: 140000, last: 150000 },
  { month: "Aug", current: 200000, last: 160000 },
  { month: "Sep", current: 170000, last: 155000 },
  { month: "Oct", current: 210000, last: 180000 },
];

function EarningSummary() {
  return (
    <div className="w-full  border border-gray-200 bg-white p-3 mt-4 shadow-sm">
      <div className="mb-1 flex items-center justify-between">
          <div className="text-sm font-semibold text-gray-900">
           Earning Summary
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="inline-flex items-center gap-2 text-gray-700">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
            Last 6 months
          </span>
          <span className="inline-flex items-center gap-2 text-gray-500">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
              Same period last year
          </span>
        </div>
      </div>

      <div className="h-52 w-full"> 
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="gradCurrent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#4F46E5"  stopOpacity="0.05" />
              </linearGradient>
                 <linearGradient id="gradLast" x1="0" y1="0" x2="0" y2="1">
                <stop  offset="0%" stopColor="#94A3B8" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false}  tickLine={false} />
            <YAxis
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              width={40}
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              formatter={(v) =>  [`$ ${Number(v).toLocaleString()}`, ""]}
                contentStyle={{ borderRadius: 8, borderColor: "#E5E7EB" }}
             />
            <Legend verticalAlign="top" height={0} wrapperStyle={{ display: "none" }} />

            <Area
              type="monotone"
              dataKey="current"
              stroke="#4F46E5"
              strokeWidth={2}
              fill="url(#gradCurrent)"
              dot={false}
              activeDot={{ r: 3 }}
            />
            <Area
              type="monotone"
              dataKey="last"
              stroke="#94A3B8"
              strokeWidth={2}
              fill="url(#gradLast)"
              dot={false}
              activeDot={{ r: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-1 text-xs text-gray-500">Mar 2022 – Oct 2022</div>
    </div>
  );
}

export default EarningSummary;
