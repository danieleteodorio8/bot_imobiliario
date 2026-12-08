import test from "node:test";
import assert from "node:assert/strict";
import { generateGeminiAnswer } from "../src/gemini.js";

test("envia a chave no cabeçalho e extrai o texto de generateContent", async () => {
  let capturedUrl = "";
  let capturedInit;
  const answer = await generateGeminiAnswer({
    apiKey: "NOT-A-REAL-API-KEY",
    model: "gemini-3.8-flash",
    systemPrompt: "Responda com base na fonte.",
    userMessage: "Fonte: informação de teste. Pergunta: qual é a resposta?",
    fetchImpl: async (url, init) => {
      capturedUrl = url;
      capturedInit = init;
      return new Response(JSON.stringify({
        candidates: [{ content: { parts: [{ text: "Resposta simulada." }] } }]
      }), { status: 200, headers: { "Content-Type": "application/json" } });
    }
  });

  assert.equal(answer, "Resposta simulada.");
  assert.equal(capturedUrl, "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent");
  assert.equal(capturedInit.headers["x-goog-api-key"], "NOT-A-REAL-API-KEY");
  assert.equal(new URL(capturedUrl).search, "");
  const requestBody = JSON.parse(capturedInit.body);
  assert.equal(requestBody.systemInstruction.parts[0].text, "Responda com base na fonte.");
  assert.match(requestBody.contents[0].parts[0].text, /informação de teste/);
  assert.equal(requestBody.generationConfig.maxOutputTokens, 1000);
});

test("não faz chamada externa quando a chave está ausente", async () => {
  let called = false;
  const answer = await generateGeminiAnswer({
    apiKey: "",
    model: "gemini-3.8-flash",
    systemPrompt: "instrução",
    userMessage: "pergunta",
    fetchImpl: async () => { called = true; }
  });
  assert.equal(answer, null);
  assert.equal(called, false);
});

test("retorna null para resposta HTTP de erro e permite o fallback documental", async () => {
  const answer = await generateGeminiAnswer({
    apiKey: "NOT-A-REAL-API-KEY",
    model: "gemini-3.8-flash",
    systemPrompt: "instrução",
    userMessage: "pergunta",
    fetchImpl: async () => new Response("{}", { status: 403 })
  });
  assert.equal(answer, null);
});
