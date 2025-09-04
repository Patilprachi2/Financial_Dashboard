"use client";
import { useEffect, useState } from "react";
import AumSipCard from "../components/AumSipCard";
import StatCard from "../components/StatCard";
import FilterBar from "../components/FilterBar";
import ChartClients from "../components/ChartClients";
import ChartSipBusiness from "../components/ChartSipBusiness";
import ChartMonthlyMis from "../components/ChartMonthlyMis";
import PdfButton from "../components/PdfButton";

export default function Page() {
  const [range, setRange] = useState("7d");
  const [summary, setSummary] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [clients, setClients] = useState<any[]>([]);
  const [sipBusiness, setSipBusiness] = useState<any[]>([]);
  const [mis, setMis] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAll = async (r:string) => {
    setLoading(true);
    const [sum, st, cl, sip, mis] = await Promise.all([
      fetch(`/api/summary?range=${r}`).then(r=>r.json()),
      fetch(`/api/stats?range=${r}`).then(r=>r.json()),
      fetch(`/api/charts/clients?range=${r}`).then(r=>r.json()),
      fetch(`/api/charts/sip?range=${r}`).then(r=>r.json()),
      fetch(`/api/charts/mis?range=${r}`).then(r=>r.json()),
    ]);
    setSummary(sum);
    setStats(st);
    setClients(cl);
    setSipBusiness(sip);
    setMis(mis);
    setLoading(false);
  };

  useEffect(()=>{ fetchAll(range); },[]);

  return (
    <main className="container-max py-6 space-y-6" id="dashboard-root">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <FilterBar onChange={(r)=>{ setRange(r); fetchAll(r); }}/>
        <PdfButton targetId="dashboard-root"/>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AumSipCard title="AUM" value={summary?.aum?.value ?? "—"} delta={summary?.aum?.mom ?? "—"} deltaType={summary?.aum?.deltaType ?? "up"} />
        <AumSipCard title="SIP" value={summary?.sip?.value ?? "—"} delta={summary?.sip?.mom ?? "—"} deltaType={summary?.sip?.deltaType ?? "up"} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats?.map((s:any)=> (
          <StatCard key={s.title} title={s.title} value={s.value} delta={s.delta} deltaType={s.deltaType}/>
        ))}
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card card-pad">
          <h3 className="font-semibold mb-2">Clients</h3>
          <ChartClients data={clients} loading={loading}/>
        </div>
        <div className="card card-pad">
          <h3 className="font-semibold mb-2">SIP Business</h3>
          <ChartSipBusiness data={sipBusiness} loading={loading}/>
        </div>
      </section>

      <section className="card card-pad">
        <h3 className="font-semibold mb-2">Monthly MIS</h3>
        <ChartMonthlyMis data={mis} loading={loading}/>
      </section>
    </main>
  );
}
