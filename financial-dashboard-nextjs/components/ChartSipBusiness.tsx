"use client";
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import Loader from "./Loader";

export default function ChartSipBusiness({ data, loading }:{ data:any[]; loading:boolean }) {
  if (loading) return <Loader/>;
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="sip" />
          <Line type="monotone" dataKey="trend" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
