import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { ClienteForm } from "@/components/clientes/ClienteForm";
import { getClientById } from "@/server/queries/clients";
import { updateClient } from "@/server/actions/clients";

type Props = { params: Promise<{ id: string }> };

export default async function EditarClientePage({ params }: Props) {
  const { id } = await params;
  const cliente = await getClientById(Number(id));
  if (!cliente) notFound();

  const action = updateClient.bind(null, cliente.id);

  return (
    <div className="space-y-4">
      <div>
        <Link
          href="/clientes"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-2"
        >
          <ChevronLeft className="size-3.5" />
          Clientes
        </Link>
        <h1 className="text-xl font-semibold">Editar Cliente</h1>
        <p className="text-muted-foreground text-sm">{cliente.name}</p>
      </div>
      <ClienteForm
        action={action}
        defaultValues={{
          name: cliente.name,
          phone: cliente.phone ?? undefined,
          address: cliente.address ?? undefined,
          postCode: cliente.postCode ?? undefined,
          observations: cliente.observations ?? undefined,
        }}
        submitLabel="Salvar Alterações"
      />
    </div>
  );
}
