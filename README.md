# Marmitas Manager

Sistema de gestão de marmitas (comida fit delivery). Next.js 14+, TypeScript, Tailwind, shadcn/ui, Drizzle ORM, TiDB Cloud (MySQL).

## Desenvolvimento

```bash
npm install
cp .env.example .env.local
# Edite .env.local com DATABASE_URL e JWT_SECRET
npm run dev
```

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e preencha:

- **DATABASE_URL** — Connection string do TiDB Cloud (MySQL). SSL obrigatório. Exemplo:  
  `mysql://USER:PASS@gateway.tidbcloud.com:4000/marmitas_manager?ssl={"rejectUnauthorized":true}`
- **JWT_SECRET** — Chave secreta para assinatura do JWT (mín. 32 caracteres).

## Banco de dados

- **Gerar migrações:** `npm run db:generate`
- **Aplicar migrações:** `npm run db:migrate`
- **Drizzle Studio:** `npm run db:studio`

Fuso horário: Brisbane (UTC+10). Semanas: terça a segunda.

## Build

```bash
npm run build
```

O build funciona sem `DATABASE_URL` (para CI/Vercel). Em runtime, login e dados exigem banco configurado.
