# Express CRUD Example

Projeto de exemplo de um CRUD simples usando **Express**, **Prisma**, **SQLite**, com **CORS**, **Helmet** e validação com **Zod**.

## Tecnologias

- [Express](https://expressjs.com/)
- [Prisma](https://www.prisma.io/)
- SQLite
- CORS
- Helmet
- Zod
- TypeScript

## Requisitos

- Node.js >= 18
- npm

## Instalação

Clone o projeto:

```bash
git clone <URL_DO_REPOSITORIO>
cd express-crud
```

Instale as dependências:

```bash
npm install
```

Configure o banco de dados (SQLite) no arquivo `.env`:

```env
DATABASE_URL="file:./dev.db"
```

Crie a migration do Prisma:

```bash
npx prisma migrate dev --name init
```

## Rodando o projeto

Compile e execute:

```bash
npx tsc
node dist/index.js
```

O servidor estará disponível em: `http://localhost:3000`

## Endpoints

| Método | Rota        | Descrição          |
| ------ | ----------- | ------------------ |
| POST   | /hello      | Criar uma mensagem |
| GET    | /hello      | Listar todas       |
| GET    | /hello/\:id | Buscar por ID      |
| PUT    | /hello/\:id | Atualizar por ID   |
| DELETE | /hello/\:id | Deletar por ID     |

### Exemplo de requisição POST

```bash
curl -X POST http://localhost:3000/hello \
-H "Content-Type: application/json" \
-d '{"message":"Hello World"}'
```
