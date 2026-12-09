import { type Order, OrderStatus } from "@/shared/models/order.model";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Detalhes do pedido",
};

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

async function getOrder(id: string): Promise<Order | null> {
  const apiUrl = process.env.NEXT_PUBLIC_STORE_API_URL;
  if (!apiUrl) return null;

  const response = await fetch(
    `${apiUrl.replace(/\/+$/, "")}/orders/${encodeURIComponent(id)}`,
    { cache: "no-store", signal: AbortSignal.timeout(5000) },
  ).catch(() => undefined);

  if (response?.status === 404) notFound();
  if (!response?.ok) return null;

  return response.json();
}

async function OrderDetails({ params }: Pick<PageProps<"/orders/[id]">, "params">) {
  const { id } = await params;
  const order = await getOrder(id);

  if (!order) {
    return (
      <div>
        <h1 className="mb-4 text-3xl font-semibold">Detalhes do pedido</h1>
        <p role="alert" className="text-muted">Não foi possível carregar o pedido.</p>
      </div>
    );
  }

  const approved = order.status === OrderStatus.Approved;
  const cardEnding = order.credit_card.number.slice(-4);

  return (
    <article className="space-y-6 rounded-lg bg-foreground/5 p-4 ring-1 ring-foreground/10 sm:p-6">
      <header className="flex flex-wrap items-center gap-3">
        <h1 className="min-w-0 text-2xl font-semibold wrap-break-word">Pedido #{order.id}</h1>
        <span
          className={`rounded-full px-3 py-1 text-sm font-medium ${
            approved ? "bg-primary text-primary-foreground" : "bg-foreground/10 text-muted"
          }`}
        >
          {approved ? "Aprovado" : "Pendente"}
        </span>
      </header>

      <section aria-labelledby="order-items">
        <h2 id="order-items" className="mb-3 text-lg font-semibold">Itens do pedido</h2>
        {order.items.length === 0 ? (
          <p className="text-sm text-muted">Nenhum item neste pedido.</p>
        ) : (
          <ul className="divide-y divide-foreground/10">
            {order.items.map(({ product, price, quantity }, index) => (
              <li key={`${product.id}-${index}`} className="flex items-center gap-4 py-3">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-full bg-foreground/10">
                  <Image src={product.image_url} alt="" fill unoptimized className="object-cover" />
                </div>
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-muted">{quantity} × {currency.format(price)}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="order-card" className="border-t border-foreground/10 pt-5">
        <h2 id="order-card" className="mb-3 text-lg font-semibold">Detalhes do cartão de crédito</h2>
        <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
          <dt className="text-muted">Número</dt>
          <dd>{`Final ${cardEnding}`}</dd>
          <dt className="text-muted">Expiração</dt>
          <dd>{`${String(order.credit_card.expiration_month).padStart(2, "0")}/${order.credit_card.expiration_year}`}</dd>
        </dl>
      </section>
    </article>
  );
}

export default function OrderDetailPage({ params }: PageProps<"/orders/[id]">) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
      <Suspense fallback={<p className="text-muted">Carregando pedido…</p>}>
        <OrderDetails params={params} />
      </Suspense>
    </main>
  );
}
