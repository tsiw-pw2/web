# Mariva Web

Site da Mariva, feito em Vue 3. Partilha as contas e os dados com a [app móvel](https://github.com/tsiw-pw2/mobile).

## Como correr

Precisas de Node.js 22.13 ou mais recente, pnpm (`npm install -g pnpm`) e a [API](https://github.com/tsiw-pw2/api) a correr no mesmo computador.

```bash
git clone https://github.com/tsiw-pw2/web.git
cd web
pnpm install
cp .env.example .env
```

No `.env`, põe `VITE_DEV_API_PORT=3000`. Depois:

```bash
pnpm run dev
```

Abre <http://localhost:5173>.

## Entrar

| Perfil | Conta |
| ------ | ----- |
| Voluntário | `voluntario@demo.pt` |
| Organizador | `organizador@demo.pt` |
| Administrador | `admin@demo.pt` |

A palavra-passe é o valor de `SEED_DEFAULT_PASSWORD` no `.env` da API.
