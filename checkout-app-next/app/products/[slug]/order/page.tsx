import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { getProduct } from "../get-product";
import { OrderForm } from "./order-form";

export const metadata: Metadata = {
  title: "Pagamento",
};

async function CheckoutProduct({ params }: Pick<PageProps<"/products/[slug]/order">, "params">) {
  const { slug } = await params;
  const product = await getProduct(slug);

  return (
    <>
      <section aria-label="Resumo do produto" className="mb-8 flex items-center gap-4 rounded-lg bg-foreground/5 p-4">
        <div className="relative size-12 shrink-0 overflow-hidden rounded-full bg-foreground/10">
          <Image src={product.image_url} alt="" fill unoptimized className="object-cover" />
        </div>
        <div>
          <p className="font-semibold">{product.name}</p>
          <p className="text-sm text-muted">
            {product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
          </p>
        </div>
      </section>
      <h2 className="mb-4 text-xl font-semibold">Pague com cartão de crédito</h2>
      <OrderForm productId={product.id} />
    </>
  );
}

export default function OrderPage({ params }: PageProps<"/products/[slug]/order">) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-3xl font-semibold">Checkout</h1>
      <Suspense fallback={<p className="text-muted">Carregando produto…</p>}>
        <CheckoutProduct params={params} />
      </Suspense>
    </main>
  );
}
