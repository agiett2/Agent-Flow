import express from "express";
import GeminiProvider from "./geminiProvider.js";
import OpenAIProvider from "./openaiProvider.js";
import RagProvider from "./rag.js";

const router = express.Router();

router.post("/chat", async (req, res) => {
  const { message, modelName } = req.body;
  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "Message must be a non-empty string" });
  }

  if (message.length > 4_000) {
    return res.status(400).json({ error: "Message must be 4,000 characters or fewer" });
  }

  if (!["openai", "gemini"].includes(modelName)) {
    return res.status(400).json({ error: "modelName must be openai or gemini" });
  }

  try {
    let llmProvider;
    if (modelName === "openai") {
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
    const queryEmbedding = await llmProvider.generateEmbeddings(message.trim());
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
      message.trim(),
      queryVector,
      faqVectors,
    );

    // Generate response using the llm provider

    const response = await llmProvider.generateResponse(prompt);

    res.json({ reply: response });
  } catch {
    console.error("The LLM provider request failed");
    res.status(500).json({ error: "Failed to get response from llm provider" });
  }
});

export default router;
