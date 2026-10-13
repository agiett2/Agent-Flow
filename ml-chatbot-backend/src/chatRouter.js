import express from "express";
import GeminiProvider from "./geminiProvider.js";
import OpenAIProvider from "./openaiProvider.js";
import RagProvider from "./rag.js";

const router = express.Router();

router.post("/chat", async (req, res) => {
  const { message, modelName } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  console.log(`Received message: ${message}`);

  try {
    let llmProvider;
    if (modelName === "gbt") {
      llmProvider = new OpenAIProvider(
        process.env.OPENAI_API_KEY,
        process.env.OPENAI_MODEL,
      );
    } else {
      llmProvider = new GeminiProvider(
        process.env.GEMINI_API_KEY,
        process.env.GEMINI_MODEL,
      );
    }
    // const response = await geminiProvider.generateResponse(message);

    // For RAG with embeddings, we would first need to generate the query embedding
    const queryEmbedding = await llmProvider.generateEmbeddings(message);
    const queryVector = queryEmbedding[0];

    // Fetch FAQ vectors from faq,json file
    const ragProvider = new RagProvider();
    const faqData = ragProvider.fetchDocumentData("faq.json");

    let faqEmbeddings;

    if (llmProvider instanceof GeminiProvider) {
      faqEmbeddings = await llmProvider.generateEmbeddings(
        faqData.map((item) => item.answer),
        "RETRIEVAL_DOCUMENT",
      );
    } else {
      faqEmbeddings = await llmProvider.generateEmbeddings(
        faqData.map((item) => item.answer),
      );
    }

    if (faqEmbeddings.length !== faqData.length) {
      throw new Error(
        `Expected ${faqData.length} FAQ embeddings, received ${faqEmbeddings.length}`,
      );
    }

    const faqVectors = faqData.map((faq, index) => ({
      ...faq,
      vector: faqEmbeddings[index],
    }));

    const prompt = ragProvider.prepareRagPrompt(
      message,
      queryVector,
      faqVectors,
    );

    // const prompt = ragProvider.prepareSimpleRagPrompt(message);
    console.log(`Prepared prompt: ${prompt}`);

    // Generate response using the llm provider

    const response = await llmProvider.generateResponse(prompt);

    res.json({ reply: response });
  } catch (error) {
    console.error("Error generating response from llm provider:", error);
    res.status(500).json({ error: "Failed to get response from llm provider" });
  }
});

export default router;
