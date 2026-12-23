import { NextRequest, NextResponse } from "next/server";
import { searchLocations } from "@/lib/locations-db";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") || "";
  const market = request.nextUrl.searchParams.get("market") || "";
  const results = searchLocations(query, 12).filter((item) => !market || item.market === market);
  return NextResponse.json({
    results: results.map((item) => ({
      id: item.id,
      name: item.name,
      postcode: item.postcode,
      councilName: item.councilName,
      seoUrl: item.seoUrl,
    })),
  });
}
