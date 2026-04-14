# PrecificaAI

SaaS completo de precificação para marketplaces (Shopee, Mercado Livre, Amazon e loja própria), construído com Next.js + TypeScript + Prisma + PostgreSQL.

## O que este projeto entrega

- Landing page premium com proposta de valor, benefícios e planos.
- Autenticação com NextAuth (cadastro, login, sessão persistente e proteção de rotas).
- Dashboard com KPIs, cards e gráfico de lucratividade.
- Calculadora de precificação com estratégias (Agressivo, Equilibrado, Premium).
- Simulador multi-canal com comparação lado a lado.
- CRUD de produtos, histórico de simulações e relatórios com exportação CSV.
- Presets de marketplaces e base pronta para assinatura (Free/Pro/Business).
- Seed de dados demo para testar em minutos.

---

## 1) Pré-requisitos (para iniciantes)

Instale:

1. **Node.js 20+**: https://nodejs.org
2. **PostgreSQL 14+**: https://www.postgresql.org/download/
3. **VS Code**: https://code.visualstudio.com
4. (Opcional) **Git**: https://git-scm.com

Verifique no terminal:

```bash
node -v
npm -v
psql --version
```

---

## 2) Como baixar o projeto

### Opção A: via git

```bash
git clone <URL_DO_REPOSITORIO>
cd saas
```

### Opção B: pasta local já disponível

Se você já está com a pasta, entre nela:

```bash
cd saas
```

---

## 3) Como abrir no VS Code

No terminal da pasta do projeto:

```bash
code .
```

Se o comando `code` não funcionar, abra manualmente pelo menu do VS Code.

---

## 4) Configurar variáveis de ambiente (.env)

1. Copie o exemplo:

```bash
cp .env.example .env
```

2. Edite o `.env` com seus dados:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/precificaai"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="gere-um-segredo-com-openssl-rand-base64-32"
```

Gerar `NEXTAUTH_SECRET`:

```bash
openssl rand -base64 32
```

---

## 5) Criar o banco e rodar Prisma

1. Crie o banco no PostgreSQL:

```sql
CREATE DATABASE precificaai;
```

2. Instale dependências:

```bash
npm install
```

3. Gere o client e rode migrations:

```bash
npm run prisma:generate
npm run prisma:migrate
```

4. Popular com dados de demonstração:

```bash
npm run prisma:seed
```

Login demo criado:
- **E-mail**: `demo@precificaai.com`
- **Senha**: `123456`

---

## 6) Iniciar o projeto

```bash
npm run dev
```

Abra no navegador:

- http://localhost:3000

---

## 7) Como testar login e funcionalidades

1. Acesse `/register` e crie uma conta (ou use login demo).
2. Entre em `/login`.
3. Vá para `/dashboard`.
4. Teste a calculadora em `/dashboard/calculator`.
5. Cadastre produtos em `/dashboard/products`.
6. Veja histórico em `/dashboard/history`.
7. Gere relatório CSV em `/dashboard/reports`.

---

## 8) Arquitetura de pastas

```txt
app/
  (auth)/login, register
  (marketing)/pricing
  dashboard/
    calculator, products, history, reports, settings, onboarding
  api/
    auth/[...nextauth], register, products, simulations, export/csv
components/
  ui/ (botão, input, card, badge)
  forms/ (login, cadastro, pricing)
  charts/
  dashboard/
lib/
  auth/
  db/
  services/ (engine de precificação)
  validations/ (Zod)
  utils/
prisma/
  schema.prisma
  seed.ts
```

---

## 9) Fórmulas de negócio implementadas

O motor de precificação considera:

- custos fixos e variáveis,
- taxas percentuais e fixas,
- desconto e devolução,
- margem alvo,
- estratégia de preço.

Resultados:

- custo total,
- preço mínimo sustentável,
- preço ideal,
- lucro bruto e líquido,
- margem bruta e líquida,
- markup,
- break-even,
- alertas e recomendação.

---

## 10) Roadmap (próximos passos)

- Edição completa das preferências de onboarding.
- Integração Stripe real.
- Multiusuário por workspace no plano Business.
- Importação em lote por CSV.
- Webhooks de marketplaces.
