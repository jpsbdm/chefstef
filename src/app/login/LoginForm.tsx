"use client";

import { useActionState } from "react";
import { login, register, type LoginResult, type RegisterResult } from "@/server/actions/auth";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const [loginState, loginAction] = useActionState<LoginResult | null, FormData>(
    async (_prev, formData) => {
      return login(null, formData);
    },
    null
  );

  const [registerState, registerAction] = useActionState<RegisterResult | null, FormData>(
    async (_prev, formData) => {
      return register(null, formData);
    },
    null
  );

  return (
    <div className="w-full max-w-sm space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Entrar</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Use seu email e senha para acessar.
        </p>
      </div>

      <form action={loginAction} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="login-email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            placeholder="seu@email.com"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="login-password" className="text-sm font-medium">
            Senha
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>
        {loginState && !loginState.ok && (
          <p className="text-sm text-destructive">{loginState.error}</p>
        )}
        <Button type="submit" className="w-full">
          Entrar
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            ou criar conta
          </span>
        </div>
      </div>

      <form action={registerAction} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="reg-name" className="text-sm font-medium">
            Nome
          </label>
          <input
            id="reg-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            placeholder="Seu nome"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="reg-email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="reg-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            placeholder="seu@email.com"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="reg-password" className="text-sm font-medium">
            Senha (mín. 6 caracteres)
          </label>
          <input
            id="reg-password"
            name="password"
            type="password"
            required
            autoComplete="new-password"
            minLength={6}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>
        {registerState && !registerState.ok && (
          <p className="text-sm text-destructive">{registerState.error}</p>
        )}
        <Button type="submit" variant="outline" className="w-full">
          Criar conta
        </Button>
      </form>
    </div>
  );
}
