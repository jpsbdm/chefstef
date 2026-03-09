import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { ClienteForm } from "@/components/clientes/ClienteForm";
import { createClient } from "@/server/actions/clients";

export default function NovoClientePage() {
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
        <h1 className="text-xl font-semibold">Novo Cliente</h1>
      </div>
      <ClienteForm action={createClient} submitLabel="Cadastrar" />
    </div>
  );
}
