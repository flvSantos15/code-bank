import { products as exampleProducts } from "@/shared/constants/products-fake-data";
import type { Product } from "@/shared/models/product.model";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Listagem de produtos",
};

async function getProducts(): Promise<{ products: Product[]; usingExamples: boolean }> {
  await connection();

  const apiUrl = process.env.NEXT_PUBLIC_STORE_API_URL;
  if (apiUrl) {
    try {
      const response = await fetch(`${apiUrl.replace(/\/+$/, "")}/products`, {
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      });

      if (response.ok) {
        const products = await response.json();
        if (Array.isArray(products)) {
          return { products, usingExamples: false };
        }
      }
    } catch (error) {
      console.error("Falha ao consultar a API de produtos.", error);
    }
  }

  return { products: exampleProducts, usingExamples: true };
}

async function ProductsList() {
  const { products, usingExamples } = await getProducts();

  return (
    <>
      {usingExamples && (
        <p className="mb-6 text-sm text-muted">Exibindo produtos de exemplo.</p>
      )}
      {products.length === 0 ? (
        <p className="text-muted">Nenhum produto disponível.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
          {products.map((product) => (
            <li key={product.id} className="flex flex-col overflow-hidden rounded-lg bg-foreground/5 ring-1 ring-foreground/10">
              <div className="relative aspect-video bg-foreground/10">
                <Image
                  src={product.image_url}
                  alt=""
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col items-start gap-4 p-4">
                <h2 className="text-xl font-semibold">{product.name}</h2>
                <Link
                  href={`/products/${encodeURIComponent(product.slug)}`}
                  className="mt-auto rounded-md px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  Detalhes
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function ProductsListPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-3xl font-semibold">Produtos</h1>
      <Suspense fallback={<p className="text-muted">Carregando produtos…</p>}>
        <ProductsList />
      </Suspense>
    </main>
  );
}
