import React from "react";

export default function StatCard({ title, value, delta, deltaType="up" }:{ title:string; value:string; delta:string; deltaType?: "up"|"down" }) {
  const isUp = deltaType === "up";
  return (
    <div className="card card-pad">
      <div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
      <div className="mt-2 flex items-baseline justify-between">
        <div className="text-2xl font-semibold">{value}</div>
        <div className={`badge ${isUp ? "badge-green" : "badge-red"}`}>{delta}</div>
      </div>
    </div>
  );
}
