"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { ClientResult } from "@/server/actions/clients";

const inputCls =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

const textareaCls =
  "flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

type DefaultValues = {
  name?: string;
  phone?: string;
  address?: string;
  postCode?: string;
  observations?: string;
};

type Props = {
  action: (prev: unknown, formData: FormData) => Promise<ClientResult>;
  defaultValues?: DefaultValues;
  submitLabel?: string;
};

export function ClienteForm({ action, defaultValues = {}, submitLabel = "Salvar" }: Props) {
  const [state, formAction] = useActionState<ClientResult | null, FormData>(
    async (_prev, formData) => action(_prev, formData),
    null
  );

  return (
    <form action={formAction} className="space-y-4 max-w-lg">
      <div className="space-y-1.5">
        <label htmlFor="name" className="text-sm font-medium">
          Nome <span className="text-destructive">*</span>
        </label>
        <input
          id="name"
          name="name"
          required
          defaultValue={defaultValues.name}
          placeholder="Nome do cliente"
          className={inputCls}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="phone" className="text-sm font-medium">
          Telefone
        </label>
        <input
          id="phone"
          name="phone"
          defaultValue={defaultValues.phone}
          placeholder="(00) 00000-0000"
          className={inputCls}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="address" className="text-sm font-medium">
          Endereço
        </label>
        <input
          id="address"
          name="address"
          defaultValue={defaultValues.address}
          placeholder="Rua, número, bairro..."
          className={inputCls}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="postCode" className="text-sm font-medium">
          CEP / Post Code
        </label>
        <input
          id="postCode"
          name="postCode"
          defaultValue={defaultValues.postCode}
          placeholder="00000-000"
          className={inputCls}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="observations" className="text-sm font-medium">
          Observações
        </label>
        <textarea
          id="observations"
          name="observations"
          defaultValue={defaultValues.observations}
          placeholder="Alergias, preferências, etc."
          className={textareaCls}
        />
      </div>

      {state && !state.ok && (
        <p className="text-sm text-destructive">{state.error}</p>
      )}

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="outline" asChild>
          <Link href="/clientes">Cancelar</Link>
        </Button>
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}
