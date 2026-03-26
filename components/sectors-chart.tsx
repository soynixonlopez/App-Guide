"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { chartData } from "@/data/site-data";

export function SectorsChart() {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.15)" />
          <XAxis dataKey="nombre" stroke="#bfc4e6" tick={{ fontSize: 12 }} />
          <YAxis stroke="#bfc4e6" />
          <Tooltip
            contentStyle={{
              background: "rgba(7,11,34,0.92)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "12px",
            }}
          />
          <Bar dataKey="valor" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7c4dff" />
              <stop offset="100%" stopColor="#29e3ff" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
