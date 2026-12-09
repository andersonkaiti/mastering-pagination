# Mastering Pagination

![Node](https://img.shields.io/badge/Node.js-24-5FA04E?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)
![Fastify](https://img.shields.io/badge/Fastify-5-000000?logo=fastify&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?logo=postgresql&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-4-3E67B1?logo=zod&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-11-F69220?logo=pnpm&logoColor=white)

API REST de posts construída para estudar **paginação** com **limit/offset** e com **cursor**, usando Fastify e PostgreSQL com arquitetura em camadas. A listagem roda contra uma base de 100 mil posts, o que deixa visível a diferença de custo entre as duas técnicas.

> A listagem atual usa **cursor**. A versão com limit/offset está no histórico do git, nos commits com escopo `pagination`.

## Stack

| Camada         | Tecnologia                                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Runtime        | Node.js 24 executando TypeScript via [`tsx`](https://tsx.is)                                                             |
| HTTP           | [Fastify 5](https://fastify.dev) + [`fastify-type-provider-zod`](https://github.com/turkerdev/fastify-type-provider-zod) |
| Validação      | [Zod 4](https://zod.dev)                                                                                                 |
| Banco de dados | PostgreSQL 17 com [`pg`](https://node-postgres.com), sem ORM                                                             |
| Documentação   | [Swagger](https://github.com/fastify/fastify-swagger) + [Scalar](https://scalar.com) em `/docs`                          |
| Seed           | [Faker](https://fakerjs.dev)                                                                                             |
| Qualidade      | [Biome](https://biomejs.dev), Husky, lint-staged e commitlint (gitmoji)                                                  |
| Gerenciador    | pnpm 11                                                                                                                  |

## Arquitetura

```mermaid
flowchart TD
    HTTP["infra/http<br/>(Fastify · rotas · factories)"]
    APP["application<br/>(casos de uso)"]
    DOMAIN["domain<br/>(entidades · contratos)"]
    DB["infra/database<br/>(pg · repositórios)"]

    HTTP --> APP
    HTTP --> DB
    APP --> DOMAIN
    DB -.implementa.-> DOMAIN
```

Os casos de uso dependem apenas dos contratos do `domain`. As factories, em `infra/http`, ligam cada caso de uso ao repositório concreto.

## Endpoints

| Método   | Rota         | Descrição                                |
| -------- | ------------ | ---------------------------------------- |
| `GET`    | `/posts`     | Lista os posts com paginação por cursor  |
| `POST`   | `/posts`     | Cria um post (`title` e `content`)       |
| `DELETE` | `/posts/:id` | Remove um post e devolve o post removido |
| `GET`    | `/docs`      | Documentação interativa da API (Scalar)  |

### `GET /posts`

| Parâmetro | Tipo   | Descrição                                        |
| --------- | ------ | ------------------------------------------------ |
| `cursor`  | UUIDv7 | Opcional. `id` do último post da página anterior |
| `perPage` | número | Opcional. Entre 1 e 50, padrão 10                |

```json
{
  "total": 100000,
  "totalPages": 10000,
  "nextCursor": "019b0c1e-6f3a-7c2d-9a41-5e8d2f7b0a13",
  "limit": 10,
  "data": [
    {
      "id": "019b0c1e-6f3a-7c2d-9a41-5e8d2f7b0a13",
      "title": "Exemplo de título",
      "content": "Exemplo de conteúdo",
      "publishedAt": "2026-12-09T05:48:15.000Z"
    }
  ]
}
```

`nextCursor` é o `id` do último post da página. Quando a página vem vazia, ele é `null`.

## Como funciona a paginação por cursor

O `id` dos posts é um **UUIDv7**, que cresce com o tempo de criação. Por isso ele serve ao mesmo tempo de chave primária, de critério de ordenação e de cursor. Cada página parte de onde a anterior parou, sem contar linhas para descartar:

```sql
SELECT id, title, content, published_at "publishedAt"
FROM posts
WHERE ($1::uuid IS NULL OR id > $1)
ORDER BY id ASC
LIMIT $2
```

```mermaid
sequenceDiagram
    participant C as Cliente
    participant A as API
    participant D as PostgreSQL

    C->>A: GET /posts?perPage=10
    A->>D: ORDER BY id LIMIT 10
    D-->>A: 10 posts
    A-->>C: data + nextCursor
    C->>A: GET /posts?perPage=10&cursor=nextCursor
    A->>D: WHERE id > cursor ORDER BY id LIMIT 10
    D-->>A: próximos 10 posts
    A-->>C: data + nextCursor
```

### Total pré-calculado

Contar 100 mil linhas a cada requisição seria caro. Por isso o `total` vem da tabela `system_summary`, que guarda um contador por entidade e é mantido por um **trigger** do PostgreSQL a cada `INSERT` e `DELETE` em `posts`.

## Modelo de dados

| Tabela           | Colunas                                                             |
| ---------------- | ------------------------------------------------------------------- |
| `posts`          | `id` (UUID, PK), `title`, `content`, `published_at` (`TIMESTAMPTZ`) |
| `system_summary` | `entity` (PK), `total_count`                                        |

O schema completo está em `src/infra/database/init.sql`.

## Setup

### Pré-requisitos

- Node.js 24+
- pnpm 11.5+ (`npm install -g pnpm`)
- Docker

### Passo a passo

**1. Instale as dependências**

```bash
pnpm install
```

**2. Configure o ambiente**

```bash
cp .env.example .env
```

```env
DATABASE_URL='postgres://root:root@localhost:5432/mastering_pagination'
PORT=3000
```

**3. Suba o banco de dados**

```bash
docker compose up -d
```

O `init.sql` cria o banco, as tabelas e o trigger na primeira inicialização. Para recriar tudo do zero, use `docker compose down -v` e suba de novo. O `-v` **apaga os dados** do banco.

**4. Popule o banco**

```bash
pnpm db:seed
```

Gera 100 mil posts com o Faker, inseridos em lotes de 1.000.

**5. Suba a API**

```bash
pnpm dev
```

A API fica em `http://localhost:3000` (ou na porta definida em `PORT`), e a documentação em `http://localhost:3000/docs`.

## Scripts

| Script         | Descrição                                         |
| -------------- | ------------------------------------------------- |
| `pnpm dev`     | Inicia a API em modo de desenvolvimento (watch)   |
| `pnpm db:seed` | Limpa a tabela de posts e a popula com dados fake |
| `pnpm format`  | Formata e corrige o código com o Biome            |

---

Projeto desenvolvido como parte do curso do JStack.
