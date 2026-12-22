import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Only real fashion, clothing, footwear & accessories categories (no groceries, furniture, or makeup)
const FASHION_CATEGORIES = [
  "mens-shirts",
  "womens-dresses",
  "tops",
  "mens-shoes",
  "womens-shoes",
  "womens-bags",
  "sunglasses",
  "mens-watches",
  "womens-watches",
  "womens-jewellery",
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const limitParam = parseInt(searchParams.get("limit") || "60", 10);
  const skipParam = parseInt(searchParams.get("skip") || "0", 10);
  const limit = Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 60;
  const skip = Number.isFinite(skipParam) && skipParam >= 0 ? skipParam : 0;

  try {
    const results = await Promise.allSettled(
      FASHION_CATEGORIES.map((cat) =>
        fetch(`https://dummyjson.com/products/category/${cat}`, {
          cache: "no-store",
        }).then((r) => (r.ok ? r.json() : { products: [] }))
      )
    );

    const allFashion = [];
    const seen = new Set();
    for (const res of results) {
      if (res.status !== "fulfilled") continue;
      const list = Array.isArray(res.value?.products) ? res.value.products : [];
      for (const item of list) {
        if (!item?.id || seen.has(item.id)) continue;
        seen.add(item.id);
        allFashion.push(item);
      }
    }

    const sliced = allFashion.slice(skip, skip + limit);
    return NextResponse.json(
      {
        products: sliced,
        total: allFashion.length,
        skip,
        limit: sliced.length,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Не удалось получить каталог одежды" },
      { status: 502 }
    );
  }
}
