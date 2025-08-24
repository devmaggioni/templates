#!/usr/bin/env node
import { Command } from "commander";

//comandos
import create from "./commands/create.js";
import choose from "./commands/choose.js";

const program = new Command();

program
  .name("my-cli")
  .description("CLI interativa com spinner e seleção de opções")
  .version("1.0.0", "-v, --version", "Mostra a versão da CLI")
  .showHelpAfterError("(Use --help para ver os comandos disponíveis)");

create(program);
choose(program);

// Mostra ajuda se nenhum comando for passado
if (process.argv.length < 3) {
  program.outputHelp();
}

// Parse dos argumentos
program.parse(process.argv);
