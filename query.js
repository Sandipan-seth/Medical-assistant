import { askQuestion } from "./src/services/queryService.js";
import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

while (true) {
    const question = await new Promise((resolve) => {
        rl.question("❔Ask: ", resolve);
    });
    if (question === "exit" || question === "quit" || question === "q") {
        break;
    }
    const answer = await askQuestion(question);
    console.log("🤖", answer);
}