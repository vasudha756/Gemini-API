
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import readline from "node:readline/promises";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("VASUDHA's Chatbot");

// Local calculator - no Gemini API required
function calculateExpression(input) {
    const expression = input.replace(/\s/g, "");

    const match = expression.match(
        /^(-?\d+(?:\.\d+)?)([+\-*/])(-?\d+(?:\.\d+)?)$/
    );

    if (!match) {
        return null;
    }

    const a = Number(match[1]);
    const operator = match[2];
    const b = Number(match[3]);

    let result;

    switch (operator) {
        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            if (b === 0) {
                return "Cannot divide by zero";
            }
            result = a / b;
            break;

        default:
            return null;
    }

    return result;
}

async function agent() {
    try {
        while (true) {
            const userInput = await rl.question("VASUDHA: ");

            if (userInput.trim().toLowerCase() === "exit") {
                console.log("Bot: Goodbye!");
                break;
            }

            // First, try local calculation
            const result = calculateExpression(userInput);

            if (result !== null) {
                console.log("Bot:", result);
                console.log();
                continue;
            }

            // Use Gemini only for normal chat
            try {
                const response = await ai.models.generateContent({
                    model: "gemini-2.5-flash",
                    contents: userInput
                });

                console.log("Bot:", response.text);

            } catch (error) {
                console.log(
                    "Bot: Gemini is temporarily unavailable. Please try again."
                );

                console.error("API Error:", error.message);
            }

            console.log();
        }
    } finally {
        rl.close();
    }
}

agent();
