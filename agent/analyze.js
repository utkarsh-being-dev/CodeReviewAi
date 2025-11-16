import dotenv from 'dotenv';
dotenv.config();
import OpenAI from "openai";
import chalk from "chalk";
import fs from "fs";
import { chunkText } from "../utils/chunker.js";
import { SYSTEM_PROMPT, buildUserPrompt } from "./reviewerPrompt.js";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
})

export async function analyzeProject(files) {
    const allReviews = [];

    for (const file of files) {
        console.log(chalk.cyan(`\n Reviewing file: ${file.path}`));

        //first we gonna chunk the file
        const chunks = chunkText(file.content);

        const fileReviews = [];

        // loop through available chunksss

        for (let i = 0; i < chunks.length; i++) {
            const chunk = chunks[i];

            console.log(chalk.gray(`→ Analyzing chunk ${i + 1}/${chunks.length}...`));

            //build the prompt
            const userPrompt = buildUserPrompt(
                file.path,
                chunk.index,
                chunks.length,
                chunk.content
            )

            //Call OpenAI
            const response = await client.chat.completions.create({
                model: "gpt-4.1-mini",
                messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    { role: "user", content: userPrompt }
                ]
            });

            const reviewText = response.choices[0].message.content;
            fileReviews.push(reviewText);
        }

        // Combine reviews
        const fullReview = fileReviews.join("\n\n---\n\n");
        allReviews.push({ path: file.path, review: fullReview });

        console.log(chalk.green(`\n✔ Finished reviewing: ${file.path}\n`));
        console.log(fullReview);
    }

    const markdown = allReviews
        .map(r => `## ${r.path}\n\n${r.review}`)
        .join("\n\n---\n\n");

    fs.writeFileSync("code-review-report.md", markdown);

    console.log(chalk.green("\nSaved report: code-review-report.md\n"));
}