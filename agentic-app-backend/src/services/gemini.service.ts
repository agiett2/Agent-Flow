import { GoogleGenAI } from "@google/genai";

class GeminiService {
  private static instance: GeminiService;
  private readonly modelName: string;
  private readonly genAi: GoogleGenAI;
  
  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    const modelName = process.env.GEMINI_MODEL;

    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is Required");
    }

    if (!modelName) {
      throw new Error("GEMINI_MODEL is Required");
    }

    this.modelName = modelName;
    this.genAi = new GoogleGenAI({apiKey});
  }
  
  public static getInstance(): GeminiService {
    if (!GeminiService.instance) {
      GeminiService.instance = new GeminiService();
    }
    return this.instance;
  }

  async generateResponse(prompt: string): Promise<string> {
    try {
      const response = await this.genAi.interactions.create({
        model: this.modelName,
        input: prompt,
        system_instruction:
          "You are a helpful assistant that can answer questions and help with tasks.",
        generation_config: {
          // temperature: 1.0,
        },
      });
      return response.output_text || "no response from the model";
    } catch (error: any) {
      console.error("Error generating response:", error);
      throw error;
    }
  }

  async generateEmbeddings(data: string | string[], taskType = "RETRIEVAL_QUERY") {
    try {
      const contents = Array.isArray(data)
        ? data.map((value) => ({
            parts: [{ text: value }],
          }))
        : data;

      const response = await this.genAi.models.embedContent({
        model: "gemini-embedding-2",
        contents,
        config: {
          taskType,
        },
      });

      const embeddings = response.embeddings?.map((embedding) => embedding.values);
      if (
        !embeddings ||
        embeddings.some((embedding) => !Array.isArray(embedding))
      ) {
        throw new Error("Gemini returned an invalid embedding response");
      }

      return embeddings;
    } catch (error: any) {
      console.error("Error generating embeddings:", error);
      throw new Error(`Error. generating embeddings: ${error.message}`);
    }
  }
}
export const GEMINI = GeminiService.getInstance();


