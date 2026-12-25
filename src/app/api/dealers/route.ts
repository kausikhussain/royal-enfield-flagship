import { NextRequest, NextResponse } from "next/server";
import dealersRaw from "@/data/dealers.json";

export interface DealerRecord {
  id: string;
  name: string;
  address: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  type: string;
  lat: string;
  lng: string;
  mapUrl: string;
  hours: string;
  storeUrl: string;
}

const DEALERS = dealersRaw as DealerRecord[];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const state = (searchParams.get("state") ?? "").trim().toLowerCase();
  const city = (searchParams.get("city") ?? "").trim().toLowerCase();
  const pincode = (searchParams.get("pincode") ?? "").trim();
  const type = (searchParams.get("type") ?? "").trim().toLowerCase();
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();
  const limitParam = Number(searchParams.get("limit") ?? "40");
  const limit = Number.isFinite(limitParam) ? Math.min(Math.max(limitParam, 1), 100) : 40;

  let filtered = DEALERS;

  if (state) {
    filtered = filtered.filter((d) => d.state.toLowerCase() === state);
  }
  if (city) {
    filtered = filtered.filter((d) => d.city.toLowerCase() === city);
  }
  if (pincode) {
    filtered = filtered.filter((d) => d.pincode.startsWith(pincode));
  }
  if (type) {
    filtered = filtered.filter((d) => d.type.toLowerCase().includes(type));
  }
  if (query) {
    filtered = filtered.filter(
      (d) =>
        d.name.toLowerCase().includes(query) ||
        d.address.toLowerCase().includes(query) ||
        d.area.toLowerCase().includes(query) ||
        d.city.toLowerCase().includes(query) ||
        d.pincode.includes(query),
    );
  }

  return NextResponse.json({
    totalMatched: filtered.length,
    totalDirectoryCount: DEALERS.length,
    items: filtered.slice(0, limit),
  });
}
