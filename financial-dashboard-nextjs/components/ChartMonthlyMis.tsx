"use client";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import Loader from "./Loader";

export default function ChartMonthlyMis({ data, loading }:{ data:any[]; loading:boolean }) {
  if (loading) return <Loader/>;
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="aum" />
          <Line type="monotone" dataKey="sip" />
          <Line type="monotone" dataKey="redemptions" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
