import { products } from "@/shared/constants/products-fake-data";
import type { Product } from "@/shared/models/product.model";
import { notFound } from "next/navigation";
import { cache } from "react";

export const getProduct = cache(async (slug: string): Promise<Product> => {
  const apiUrl = process.env.NEXT_PUBLIC_STORE_API_URL;

  if (apiUrl) {
    const response = await fetch(
      `${apiUrl.replace(/\/+$/, "")}/products/${encodeURIComponent(slug)}`,
      { cache: "no-store", signal: AbortSignal.timeout(5000) },
    ).catch(() => undefined);

    if (response?.ok) {
      return response.json();
    }

    if (response?.status === 404) {
      notFound();
    }
  }

  const product = products.find((item) => item.slug === slug);
  if (!product) {
    notFound();
  }

  return product;
});
