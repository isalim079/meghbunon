import { NextResponse } from "next/server";
import { getAllLookbookPosts } from "@/data/lookbook";

export function GET() {
  return NextResponse.json({ items: getAllLookbookPosts() });
}
