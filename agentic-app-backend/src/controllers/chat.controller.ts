import type { Request, Response } from "express";
import { GEMINI } from "../services/gemini.service.ts";


export class ChatController {

   static async generateResponse(req: Request, res: Response) {
        const { message } = req.body;
        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({ error: "Message must be a non-empty string" });
        }

        if (message.length > 4_000) {
            return res.status(400).json({ error: "Message must be 4,000 characters or fewer" });
        }
        
        try {
            const response = await GEMINI.generateResponse(message.trim());
            res.json({reply: response });
        }
        catch {
            console.error("The LLM provider request failed");
            res.status(500).json({ error: "Failed to get response from llm provider" });
        }
    }
}

export default ChatController;