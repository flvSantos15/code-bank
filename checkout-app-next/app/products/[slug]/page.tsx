import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getProduct } from "./get-product";

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  return { title: `${product.name} - Detalhes do produto` };
}

async function ProductDetails({ params }: Pick<PageProps<"/products/[slug]">, "params">) {
  const { slug } = await params;
  const product = await getProduct(slug);

  return (
    <article className="overflow-hidden rounded-lg bg-foreground/5 ring-1 ring-foreground/10">
      <header className="space-y-3 p-6">
        <h1 className="text-2xl font-semibold uppercase">{product.name}</h1>
        <p className="text-muted">
          {product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
        </p>
        <Link
          href={`/products/${encodeURIComponent(product.slug)}/order`}
          className="inline-flex rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Comprar
        </Link>
      </header>
      <div className="relative aspect-video bg-foreground/10">
        <Image src={product.image_url} alt="" fill unoptimized className="object-cover" />
      </div>
      <p className="p-6 text-sm leading-relaxed text-muted">{product.description}</p>
    </article>
  );
}

export default function ProductDetailPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
      <Suspense fallback={<p className="text-muted">Carregando produto…</p>}>
        <ProductDetails params={params} />
      </Suspense>
    </main>
  );
}
