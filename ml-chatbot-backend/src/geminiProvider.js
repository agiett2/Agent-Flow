import { GoogleGenAI } from "@google/genai";

class GeminiProvider {
  constructor(apiKey, modelName) {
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

  async generateResponse(prompt) {
    try {
      const response = await this.genAi.interactions.create({
        model: this.modelName,
        input: prompt,
        system_instruction:
          "You are a helpful assistant that can answer questions and help with tasks.",
        generation_config: {
          temperature: 1.0,
        },
      });
      return response.output_text || "no response from the model";
    } catch {
      console.error("Gemini response generation failed");
      throw new Error("Gemini response generation failed");
    }
  }

  async generateEmbeddings(text, taskType = "RETRIEVAL_QUERY") {
    try {
      const contents = Array.isArray(text)
        ? text.map((value) => ({
            parts: [{ text: value }],
          }))
        : text;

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
    } catch {
      console.error("Gemini embedding generation failed");
      throw new Error("Gemini embedding generation failed");
    }
  }
}

export default GeminiProvider;
