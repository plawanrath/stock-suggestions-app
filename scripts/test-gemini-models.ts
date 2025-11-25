import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

async function main() {
    try {
        // There isn't a direct listModels method on the main class in some versions, 
        // but we can try to infer or just test a simple prompt on a known model.
        // Actually, let's try to use the model we think should work and print a more detailed error if possible.
        // Or better, let's try a few common names.

        const models = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-1.0-pro", "gemini-pro"];

        for (const modelName of models) {
            console.log(`Testing model: ${modelName}`);
            try {
                const model = genAI.getGenerativeModel({ model: modelName });
                const result = await model.generateContent("Hello, are you there?");
                console.log(`SUCCESS: ${modelName} responded:`, result.response.text());
                return; // Found one!
            } catch (e: any) {
                console.log(`FAILED: ${modelName} - ${e.message}`);
            }
        }
    } catch (e) {
        console.error(e);
    }
}

main();
