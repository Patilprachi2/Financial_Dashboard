import { NextResponse } from "next/server";
export async function GET(req: Request) {
  const data = [
    { x: 10, y: 120, z: 30 },
    { x: 20, y: 80, z: 50 },
    { x: 30, y: 150, z: 20 },
    { x: 40, y: 200, z: 60 },
    { x: 50, y: 90, z: 40 }
  ];
  return NextResponse.json(data);
}
