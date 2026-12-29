import { NextResponse } from "next/server";
import { getRelatedProducts } from "@/data/products";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  return NextResponse.json({ items: getRelatedProducts(slug, 4) });
}
