import Link from "next/link";

export default function AumSipCard({ title, value, delta, href="#", deltaType="up" }:{ title:string; value:string; delta:string; href?:string; deltaType?: "up"|"down"}) {
  const isUp = deltaType === "up";
  return (
    <div className="card card-pad">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
          <div className="mt-2 text-3xl font-semibold">{value}</div>
          <div className={`mt-2 badge ${isUp ? "badge-green" : "badge-red"}`}>{delta} MoM</div>
        </div>
        <Link href={href} className="btn btn-primary">View Report</Link>
      </div>
    </div>
  );
}
