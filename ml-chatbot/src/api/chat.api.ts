import type { LLMResponse } from "../types/chat";

const API_URL: string = import.meta.env.VITE_API_URL || "";

export async function sendMessageToLLM(message: string, modelName: string): Promise<LLMResponse> {
  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message, modelName }),
  });

  if (!response.ok) {
    let errMessage: string = "Something went wrong";
    try {
      const errorData = await response.json();
      errMessage = errorData?.error || errorData?.message || errMessage;
    } catch {
        errMessage = 'Server error occured';
    }

    throw new Error(errMessage);
  }

  return response.json() as Promise<LLMResponse>;
}
