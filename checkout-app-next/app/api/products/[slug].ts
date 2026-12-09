import { products } from "@/shared/constants/products-fake-data";
import { Product } from "@/shared/models/product.model";
import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Product | { message: string }>
) {
  const { slug } = req.query;
  const product = products.find((p) => p.slug === slug);

  if (product) {
    res.status(200).json(product);
  }

  res.status(404).json({ message: "Product not found" });
}