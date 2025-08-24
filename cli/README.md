# mycli

CLI interativa em **TypeScript** que permite selecionar opções no terminal com um spinner animado.

## Instalação

Se você quiser testar localmente:

```bash
cd mycli
npm install
npm run build
node dist/index.js choose
```

Para usar globalmente (ou via `npx`):

```bash
npm link # ou sudo npm link
mycli choose
```

---

### Ver versão

```bash
mycli -v
mycli --version
```

### Mostrar ajuda

```bash
mycli --help
```

## Tecnologias usadas

- [TypeScript](https://www.typescriptlang.org/)
- [Commander](https://www.npmjs.com/package/commander)
- [Inquirer](https://www.npmjs.com/package/inquirer)
- [Ora](https://www.npmjs.com/package/ora)
