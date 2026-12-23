import { NextRequest, NextResponse } from "next/server";

function stateFromRegion(region: string) {
  const value = region.trim().toLowerCase();
  if (["vic", "victoria"].includes(value)) return "VIC";
  if (["qld", "queensland"].includes(value)) return "QLD";
  if (["nsw", "new south wales"].includes(value)) return "NSW";
  return "";
}

export async function GET(request: NextRequest) {
  const country = (request.headers.get("cf-ipcountry") || "").toUpperCase();
  const region = request.headers.get("cf-region") || request.headers.get("cf-region-code") || "";
  const city = request.headers.get("cf-ipcity") || "";
  const fromCloudflare = country === "AU" ? stateFromRegion(region) : "";

  return NextResponse.json({
    country: country || null,
    region: region || null,
    city: city || null,
    state: fromCloudflare || "NSW",
    source: fromCloudflare ? "cloudflare" : "default",
  });
}
