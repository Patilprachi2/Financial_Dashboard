"use client";
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import Loader from "./Loader";

export default function ChartClients({ data, loading }:{ data:any[]; loading:boolean }) {
  if (loading) return <Loader/>;
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="x" name="AUM" />
          <YAxis dataKey="y" name="Clients" />
          <ZAxis dataKey="z" range={[60, 400]} name="Volume" />
          <Tooltip />
          <Scatter data={data} />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
