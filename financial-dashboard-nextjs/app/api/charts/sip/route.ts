import { NextResponse } from "next/server";
export async function GET(req: Request) {
  const data = [
    { name:"Mon", sip: 40, trend: 35 },
    { name:"Tue", sip: 55, trend: 45 },
    { name:"Wed", sip: 50, trend: 48 },
    { name:"Thu", sip: 60, trend: 52 },
    { name:"Fri", sip: 65, trend: 58 },
    { name:"Sat", sip: 70, trend: 63 },
    { name:"Sun", sip: 50, trend: 60 }
  ];
  return NextResponse.json(data);
}
