# Repositório de Exemplos

Este repositório contém **vários projetos de exemplo** em Node.js e React, criados para estudo, referência e aprendizado. Ele inclui APIs, aplicações web e CLI.

---

## Projetos incluídos

### 1️⃣ API Fastify

- Exemplo de API usando **Fastify**, **Prisma** e **SQLite**.
- CRUD completo com validação via **Zod**.
- Configuração de **CORS** e **Helmet**.

### 2️⃣ API Express

- Exemplo de API usando **Express**, **Prisma** e **SQLite**.
- CRUD completo com validação via **Zod**.
- Configuração de **CORS** e **Helmet**.

### 3️⃣ CLI Node.js

- Exemplo de **Command Line Interface (CLI)** em Node.js/TypeScript.
- Permite testes de comandos e interação via terminal.
- Demonstra o uso de TypeScript, npm scripts e prompts interativos.

### 4️⃣ React App

- Exemplo de **React** usando **Styled Components**.
- Inclui **tema claro/escuro** e botão para alternar tema.
- Demonstra uso de **estilos globais** e componentes reutilizáveis.

---

## Como usar

1. Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>
cd <NOME_DO_REPOSITORIO>
```

2. Entre na pasta do projeto que deseja executar, por exemplo:

```bash
cd api-express
```

3. Instale as dependências:

```bash
npm install
```

4. Siga as instruções específicas de cada projeto (ex.: rodar migrations para APIs, `npm start` para React).

---

## Estrutura do repositório

```
/api-express       # Exemplo de API Express + Prisma + SQLite
/api-fastify       # Exemplo de API Fastify + Prisma + SQLite
/cli               # Exemplo de CLI em Node.js/TypeScript
/react-app         # Exemplo de React + Styled Components com tema
```

---

## Observações

- Este repositório é apenas para **estudo e referência**.
- Alguns arquivos (como `.env`, `node_modules` e bancos SQLite locais) estão no `.gitignore`.
- As APIs usam **Prisma + SQLite**, então é necessário rodar as migrations antes de testar.
