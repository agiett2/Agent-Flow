import OpenAI from "openai";

class OpenAIProvider {
  constructor(apiKey, modelName) {
    this.apiKey = apiKey;
    this.modelName = modelName;

    if (!apiKey) {
      throw new Error("API key is required for OpenAIProvider");
    }

    if (!modelName) {
      throw new Error("Model name is required for OpenAIProvider");
    }
    this.openAi = new OpenAI({
      apiKey: this.apiKey,
    });
  }

  async generateResponse(prompt) {
    try {
      const response = await this.openAi.responses.create({
        model: this.modelName,
        input: prompt,
      });
      return response.output_text || "No response from OpenAI";
    } catch {
      console.error("OpenAI response generation failed");
      throw new Error("OpenAI response generation failed");
    }
  }

  async generateEmbeddings(text) {
    try {
      const response = await this.openAi.embeddings.create({
        model: "text-embedding-3-small",
        input: text,
        encoding_format: "float",
      });
      return response.data.map((item) => item.embedding);
    } catch {
      console.error("OpenAI embedding generation failed");
      throw new Error("OpenAI embedding generation failed");
    }
  }
}

export default OpenAIProvider;
