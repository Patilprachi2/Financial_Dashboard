import { NextResponse } from "next/server";
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const range = searchParams.get("range") || "7d";
  const data = {
    aum: { value: "₹ 12.4 Cr", mom: "+3.2%", deltaType: "up" },
    sip: { value: "₹ 4.8 L", mom: "+1.1%", deltaType: "up" }
  };
  return NextResponse.json(data);
}
