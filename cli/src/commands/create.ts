import { Command } from "commander";
import inquirer from "inquirer";
import ora from "ora";
import fs from "node:fs";

async function create(program: Command): Promise<void> {
  program
    .command("create")
    .description("Escolha uma opção no menu")
    .action(async () => {
      const answers = await inquirer.prompt([
        {
          type: "list",
          name: "option",
          message: "Selecione uma opção:",
          choices: ["React", "API com Fastify"],
        },
      ]);

      const dirName = await inquirer.prompt([
        {
          type: "input",
          name: "name",
          message: "Qual vai ser o nome da pasta?",
          validate: (input: string) =>
            input.trim() !== "" || "O nome não pode ser vazio",
        },
      ]);

      const spinner = ora(`Criando projeto: ${answers.option}...`).start();

      if (fs.existsSync("./" + dirName.name)) {
        spinner.fail(`O diretório ${dirName.name} já existe!`);
        return;
      }
      await fs.mkdir("./" + dirName.name, () => {
        spinner.succeed(`${answers.option} criado com sucesso!`);
      });
    });
}

export default create;
