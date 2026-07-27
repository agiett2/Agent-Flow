import fs from "node:fs";
import path from "node:path";
import cosineSimilarity from "compute-cosine-similarity";

class RagProvider {
  prepareSimpleRagPrompt(prompt) {
    // const filePath = path.join(process.cwd(), "data", "knowledgeBase.json");
    // const kbData = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const kbData = this.fetchDocumentData("knowledgeBase.json");
    const context = kbData
      .map((item) => `Q: ${item.question}\nA: ${item.answer}`)
      .join("\n\n");
    const promt = `You are an AI assistant with access to the following knowledge base: ${context}. Based on the above knowledge, answer the following question: User: ${prompt} Answer in one short sentence.`;
    return promt;
  }

  prepareRagPrompt(query, queryVector, faqVectors) {
    // find the best matches using cosine similarity
    const ranked = faqVectors
      .map((item, index) => ({
        ...item,
        score: cosineSimilarity(queryVector, item.vector),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 2);

      console.log("query vector", queryVector);
      console.log("Top 2 ranked FAQ vectors", ranked);

    // This is the context that will be used to answer the question
    // commented out is the question and answer context
    // const context = ranked.map((item) => `Q: ${item.question}\nA: ${item.answer}`).join("\n\n");
    const context = ranked.map((item) => item.answer).join("\n");
    const prompt =
      `Use the context below to answer the question. If the answer isnt there, say "I dont have a proper answer for that question, Its not availble in the documentation, but I will try to help you as best as I can" and try to answer the question based on your general knowledge.
    
    Context: ${context}
    
    User: ${query}`.trim();
    return prompt;
  }

  fetchDocumentData(fileName) {
    const filePath = path.join(process.cwd(), "data", fileName);
    const documentData = fs.readFileSync(filePath, "utf8");

    if (!documentData.trim()) {
      throw new Error(`${fileName} is empty`);
    }

    const parsedData = JSON.parse(documentData);
    if (!Array.isArray(parsedData)) {
      throw new TypeError(`${fileName} must contain a JSON array`);
    }

    return parsedData;
  }
}

export default RagProvider;
