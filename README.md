# Mariva Web

Site da **Mariva**, a plataforma que junta voluntários e organizadores em limpezas de praias. Usa a [API](https://github.com/tsiw-pw2/api) e partilha as contas e os dados com a [app móvel](https://github.com/tsiw-pw2/mobile).

Feito com Vue 3, Vite, TypeScript e Tailwind CSS.

---

## Como correr

### 1. Pré-requisitos

- Node.js 22.12 ou mais recente
- pnpm (`npm install -g pnpm`)
- A [API](https://github.com/tsiw-pw2/api) a correr em `http://127.0.0.1:3000`

### 2. Instalar e configurar

```bash
git clone https://github.com/tsiw-pw2/web.git
cd web
pnpm install
cp .env.example .env
```

| Variável | Desenvolvimento |
| -------- | --------------- |
| `VITE_API_URL` | Deixa **vazio** (usa proxy Vite) |
| `VITE_DEV_API_PORT` | **Muda para `3000`**, a porta da API. O `.env.example` traz `3001` |
| `VITE_APP_NAME` | Nome no título do browser (ex.: `Mariva`) |

Na API, `CLIENT_URL` deve ser `http://localhost:5173`.

### 3. Arrancar

```bash
pnpm run dev
```

Abre **[http://localhost:5173](http://localhost:5173)**.

### 4. Entrar

As contas existem depois de correr `pnpm run db:seed` na API. Esse comando **apaga tudo** o que estiver na base de dados.

| Conta | Perfil |
| ----- | ------ |
| `admin@demo.pt` | Administrador |
| `organizador@demo.pt` | Organizador |
| `voluntario2@demo.pt` | Voluntário |

A palavra-passe é o valor de `SEED_DEFAULT_PASSWORD` no `.env` da API (`Demo2026!`, se não o mudares).

---

## Ordem de arranque

```
1. Base de dados
2. cd api && pnpm run dev      ← terminal 1
3. cd web && pnpm run dev      ← terminal 2
4. http://localhost:5173
```

---

## Outros comandos

| Comando | Descrição |
| ------- | --------- |
| `pnpm run build` | Type-check + build de produção |
| `pnpm run preview` | Pré-visualizar o build |
| `pnpm test` | Testes unitários (Vitest) |

---

## Autenticação (resumo)

- JWT em **memória** no browser (nunca em `localStorage`)
- Refresh token em cookie `httpOnly` (API)
- Após 401, a app renova o token com `PATCH /sessions/current`

---

## Estrutura (resumo)

- `src/app/` — router, arranque
- `src/modules/` — campanhas, praias, auth, settings, …
- `src/shared/` — componentes UI e layout
- `src/infrastructure/` — cliente HTTP
