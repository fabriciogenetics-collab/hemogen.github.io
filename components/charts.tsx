"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const colors = ["#0f2a4a", "#b91c1c", "#2563eb", "#7f1d1d", "#0f766e", "#9333ea"];

export function BarPanel({ data }: { data: { name: string; value: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="name" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Bar dataKey="value" radius={[10, 10, 0, 0]} fill="#b91c1c" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function PiePanel({ data }: { data: { name: string; value: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie data={data} innerRadius={62} outerRadius={105} paddingAngle={3} dataKey="value" label>
          {data.map((_, index) => <Cell key={index} fill={colors[index % colors.length]} />)}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function TimeSeriesPanel({ data }: { data: { name: string; value: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="blood" x1="0" x2="0" y1="0" y2="1">
            <stop offset="5%" stopColor="#b91c1c" stopOpacity={0.5} />
            <stop offset="95%" stopColor="#b91c1c" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="name" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Area type="monotone" dataKey="value" stroke="#b91c1c" strokeWidth={3} fill="url(#blood)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
