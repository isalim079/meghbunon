import { NextResponse } from "next/server";
import { getActiveCategories } from "@/data/categories";

export function GET() {
  return NextResponse.json({ items: getActiveCategories() });
}
