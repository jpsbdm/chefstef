import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { PedidoForm } from "@/components/pedidos/PedidoForm";
import { createOrder } from "@/server/actions/orders";
import { getMenuOptions } from "@/server/queries/menu";
import { getClients } from "@/server/queries/clients";
import { getOrCreateCurrentWeek } from "@/server/queries/weeks";

export default async function NovoPedidoPage() {
  const [menuOptions, clients, currentWeek] = await Promise.all([
    getMenuOptions(),
    getClients(),
    getOrCreateCurrentWeek(),
  ]);

  if (!currentWeek) {
    return (
      <div className="text-muted-foreground">
        Banco de dados não configurado.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <Link
          href="/pedidos"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-2"
        >
          <ChevronLeft className="size-3.5" />
          Pedidos
        </Link>
        <h1 className="text-xl font-semibold">Novo Pedido</h1>
      </div>
      <PedidoForm
        action={createOrder}
        menuOptions={menuOptions}
        clients={clients}
        currentWeek={currentWeek}
        submitLabel="Criar Pedido"
      />
    </div>
  );
}
