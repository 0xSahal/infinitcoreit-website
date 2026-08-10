import { NextResponse } from "next/server";
import { client } from "@/sanity/lib/client";
import { defineEnableDraftMode } from "next-sanity/draft-mode";

const token = process.env.SANITY_API_READ_TOKEN;

const draftModeHandlers = token
  ? defineEnableDraftMode({
      client: client.withConfig({ token }),
    })
  : null;

export async function GET(request: Request) {
  if (!draftModeHandlers) {
    return NextResponse.json(
      { error: "Draft mode is not configured." },
      { status: 503 },
    );
  }
  return draftModeHandlers.GET(request);
}
