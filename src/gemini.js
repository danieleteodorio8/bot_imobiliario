const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";
const DEFAULT_MODEL = "gemini-3.8-flash";
const MAX_ANSWER_LENGTH = 3900;

/**
 * Gera uma resposta pontual com Gemini. A chave é enviada somente no cabeçalho
 * servidor-servidor e nunca é incluída na URL, no corpo ou em logs.
 */
export async function generateGeminiAnswer({
  apiKey = process.env.GEMINI_API_KEY,
  model = process.env.GEMINI_MODEL || DEFAULT_MODEL,
  systemPrompt,
  userMessage,
  fetchImpl = globalThis.fetch
} = {}) {
  if (!apiKey || !model || !systemPrompt || !userMessage || typeof fetchImpl !== "function") return null;

  let response;
  try {
    const endpoint = `${GEMINI_API_BASE}/${encodeURIComponent(String(model))}:generateContent`;
    response = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: userMessage }] }],
        generationConfig: {
          temperature: 0.25,
          maxOutputTokens: 1000
        }
      }),
      signal: AbortSignal.timeout(22000)
    });
  } catch {
    return null;
  }

  if (!response.ok) return null;
  let data;
  try {
    data = await response.json();
  } catch {
    return null;
  }
  if (data?.error) return null;

  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return null;
  const text = parts
    .filter((part) => typeof part?.text === "string" && part.thought !== true)
    .map((part) => part.text.trim())
    .filter(Boolean)
    .join(" ")
    .trim();
  return text ? text.slice(0, MAX_ANSWER_LENGTH) : null;
}
