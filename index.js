import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import readline from "node:readline/promises";
dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

console.log("Welcome to the Gemini API interaction demo!");
console.log("================================");
console.log("my chatbot");
console.log("================================");
console.log("Type 'exit' to quit the program.");

async function chat() {
    while (true) {
        const question = await rl.question("Enter topic: ");

        if (question.toLowerCase().trim() === "exit") {
            console.log("Bot: Goodbye!");
            break;
        }

        const interaction = await ai.interactions.create({
            model: "gemini-3.1-flash-lite",
            input: `create a 5 multiple  choice questions on the topic ${question}each question should have 4 option like A,B,C,D at the last it should have answers on each question with correct answers`
        });

        console.log("Bot:", interaction.output_text);
    }

    rl.close();
}

chat();