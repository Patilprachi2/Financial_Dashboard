import { NextResponse } from "next/server";
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const range = searchParams.get("range") || "7d";
  const data = [
    { title:"Purchases", value:"₹ 18.2 L", delta:"+4.1%", deltaType:"up" },
    { title:"Redemptions", value:"₹ 9.3 L", delta:"-1.8%", deltaType:"down" },
    { title:"Rejected Transactions", value:"12", delta:"-0.5%", deltaType:"down" },
    { title:"SIP Rejections", value:"4", delta:"+0.4%", deltaType:"up" },
    { title:"New SIP", value:"36", delta:"+6.3%", deltaType:"up" }
  ];
  return NextResponse.json(data);
}
