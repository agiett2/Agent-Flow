import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  apiKey: string;
  modelName: string;
  genAi: GoogleGenAI;
  constructor(apiKey: string, modelName: string) {
    this.apiKey = apiKey;
    this.modelName = modelName;
    if (!this.apiKey) {
      throw new Error("API key is required");
    }
    if (!this.modelName) {
      throw new Error("Model name is required");
    }
    this.genAi = new GoogleGenAI({apiKey: this.apiKey});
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

