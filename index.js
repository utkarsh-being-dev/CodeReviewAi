import dotenv from "dotenv";
import inquirer from "inquirer";
import chalk from "chalk";
import { scanProjectFiles } from './utils/fileScanner.js';
import { analyzeProject } from './agent/analyze.js';

dotenv.config();

async function main () {
    console.clear();
    console.log(chalk.cyan("    Code Reviewer Agent    "));
    console.log(chalk.gray("---------------------------"));

    const answers = await inquirer.prompt([
        {
            type: 'input',
            name: 'folder',
            message: 'Which folder do you want to review ?',
            default: './src'
        }
    ]);

    const folderPath = answers.folder;

    console.log(chalk.yellow("\n Scanning project files...\n"));
    const files = await scanProjectFiles(folderPath);

    if (files.length === 0) {
        console.log(chalk.red(" No files found to review."));
        return;
    }

    console.log(chalk.green(`Found ${files.length} code files.\n`));
    console.log(chalk.yellow("Sending files to AI Agent for review...\n"));

    await analyzeProject(files);
    
    console.log(chalk.green("\n Review complete!"));

}

main();