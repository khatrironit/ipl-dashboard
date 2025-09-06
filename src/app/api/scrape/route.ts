import { NextRequest, NextResponse } from "next/server";
import { IPLScraper } from "@/lib/scraper";
import { ApiResponse, ScrapingResult } from "@/types";

export async function GET(request: NextRequest) {
  try {
    const scraper = IPLScraper.getInstance();
    const result = await scraper.scrapeIPLData();

    const response: ApiResponse<ScrapingResult> = {
      success: result.success,
      data: result,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error("API Error:", error);

    const errorResponse: ApiResponse<null> = {
      success: false,
      error: "Internal server error",
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(errorResponse, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { forceRefresh } = body;

    const scraper = IPLScraper.getInstance();
    const result = await scraper.scrapeIPLData();

    const response: ApiResponse<ScrapingResult> = {
      success: result.success,
      data: result,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error("API Error:", error);

    const errorResponse: ApiResponse<null> = {
      success: false,
      error: "Internal server error",
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(errorResponse, { status: 500 });
  }
}
