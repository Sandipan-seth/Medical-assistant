import { askQuestion } from "./src/services/queryService.js";
import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

while (true) {
    const question = await new Promise((resolve) => {
        rl.question("Ask: ", resolve);
    });
    const answer = await askQuestion(question);
    console.log(answer);
}