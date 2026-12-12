
import { GoogleGenAI } from "@google/genai";

export const chatWithAI = async (req, res) => {
    try {
        console.log("AI Chat API Called");

        const { messages } = req.body;

        // Check Gemini API key
        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                success: false,
                message: "Gemini API key is missing"
            });
        }

        // Validate messages
        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please enter a message"
            });
        }

        // Keep only the latest 20 messages
        const validMessages = messages
            .filter(
                (msg) =>
                    ["user", "assistant"].includes(msg.role) &&
                    typeof msg.content === "string" &&
                    msg.content.trim()
            )
            .slice(-20);

        if (
            validMessages.length === 0 ||
            validMessages[validMessages.length - 1].role !== "user"
        ) {
            return res.status(400).json({
                success: false,
                message: "Please send a valid user message"
            });
        }

        // Prepare conversation
        const conversation = validMessages
            .map((msg) => {
                const role =
                    msg.role === "user" ? "User" : "Assistant";

                return `${role}: ${msg.content.trim()}`;
            })
            .join("\n\n");

        const prompt = `
You are a helpful, friendly AI assistant similar to ChatGPT.

Answer questions about any topic, including programming,
education, science, technology, business, and daily life.

Instructions:
1. Give clear and useful answers.
2. Explain difficult topics in simple language when appropriate.
3. Use examples when helpful.
4. Answer follow-up questions using the conversation context.
5. If you do not know something, say so honestly.

Conversation:
${conversation}

Assistant:
`;

        // Connect to Gemini
        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY,
            vertexai: false
        });

        console.log("Sending message to Gemini...");

        const response = await ai.interactions.create({
            model: "gemini-3.8-flash",
            input: prompt
        });

        const answer = response.output_text?.trim();

        console.log("Gemini response received");

        if (!answer) {
            return res.status(502).json({
                success: false,
                message: "AI could not generate an answer"
            });
        }

        return res.status(200).json({
            success: true,
            answer: answer
        });

    } catch (error) {
        console.error("AI Chat Error:", error);

        return res.status(502).json({
            success: false,
            message: "Unable to get AI response"
        });
    }
};
