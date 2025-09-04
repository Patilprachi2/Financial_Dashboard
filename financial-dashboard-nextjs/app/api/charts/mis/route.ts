import { NextResponse } from "next/server";
export async function GET(req: Request) {
  const data = [
    {"name":"Jan","aum": 120, "sip": 60, "redemptions": 30},
    {"name":"Feb","aum": 130, "sip": 62, "redemptions": 32},
    {"name":"Mar","aum": 135, "sip": 64, "redemptions": 35},
    {"name":"Apr","aum": 140, "sip": 66, "redemptions": 33},
    {"name":"May","aum": 150, "sip": 69, "redemptions": 31},
    {"name":"Jun","aum": 160, "sip": 72, "redemptions": 36},
    {"name":"Jul","aum": 170, "sip": 75, "redemptions": 34},
    {"name":"Aug","aum": 180, "sip": 78, "redemptions": 33},
    {"name":"Sep","aum": 190, "sip": 80, "redemptions": 37},
    {"name":"Oct","aum": 200, "sip": 83, "redemptions": 35},
    {"name":"Nov","aum": 210, "sip": 86, "redemptions": 36},
    {"name":"Dec","aum": 220, "sip": 90, "redemptions": 38}
  ];
  return NextResponse.json(data);
}
