"use client";

import type { CreditCard } from "@/shared/models/credit-card.model";
import type { Order } from "@/shared/models/order.model";
import { useRouter } from "next/navigation";
import { useSnackbar } from "notistack";
import { type FormEvent, useState } from "react";

const fieldClass = "mt-1 block w-full rounded-md border border-foreground/20 bg-background px-3 py-2 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function OrderForm({ productId }: { productId: string }) {
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const [pending, setPending] = useState(false);

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const fields = new FormData(event.currentTarget);
    const creditCard: CreditCard = {
      name: String(fields.get("name")).trim(),
      number: String(fields.get("number")),
      cvv: String(fields.get("cvv")),
      expiration_month: Number(fields.get("expiration_month")),
      expiration_year: Number(fields.get("expiration_year")),
    };

    setPending(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_STORE_API_URL;
      if (!apiUrl) throw new Error("API de pedidos indisponível");

      const response = await fetch(`${apiUrl.replace(/\/+$/, "")}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          credit_card: creditCard,
          items: [{ product_id: productId, quantity: 1 }],
        }),
        signal: AbortSignal.timeout(15000),
      });

      if (!response.ok) throw new Error("Falha ao criar pedido");

      const order: Pick<Order, "id"> = await response.json();
      if (!order.id) throw new Error("Pedido sem identificador");

      router.push(`/orders/${encodeURIComponent(order.id)}`);
    } catch {
      enqueueSnackbar("Erro ao realizar sua compra.", { variant: "error" });
      setPending(false);
    }
  }

  return (
    <form method="post" onSubmit={submitOrder} className="space-y-5">
      <fieldset disabled={pending} className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium">
          Nome
          <input name="name" autoComplete="cc-name" required className={fieldClass} />
        </label>
        <label className="text-sm font-medium">
          Número do cartão
          <input name="number" inputMode="numeric" autoComplete="cc-number" maxLength={16} pattern="[0-9]+" required className={fieldClass} />
        </label>
        <label className="text-sm font-medium">
          CVV
          <input name="cvv" inputMode="numeric" autoComplete="cc-csc" maxLength={4} pattern="[0-9]{3,4}" required className={fieldClass} />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="text-sm font-medium">
            Mês de expiração
            <input name="expiration_month" type="number" min={1} max={12} autoComplete="cc-exp-month" required className={fieldClass} />
          </label>
          <label className="text-sm font-medium">
            Ano de expiração
            <input name="expiration_year" type="number" min={1} autoComplete="cc-exp-year" required className={fieldClass} />
          </label>
        </div>
      </fieldset>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-md bg-primary px-4 py-2.5 font-semibold text-primary-foreground hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
      >
        {pending ? "Processando…" : "Pagar"}
      </button>
    </form>
  );
}
