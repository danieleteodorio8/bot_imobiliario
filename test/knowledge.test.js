import test from "node:test";
import assert from "node:assert/strict";
import { answerFromDocument } from "../src/knowledge.js";

test("a pergunta geral sobre tipologias traz as três unidades e metragens", () => {
  const answer = answerFromDocument("Quais são as tipologias e metragens das unidades?");
  assert.match(answer, /31,40 m²/);
  assert.match(answer, /58,25 m²/);
  assert.match(answer, /102,10 m²/);
});

test("perguntas específicas retornam a metragem da unidade correta", () => {
  assert.match(answerFromDocument("Qual a metragem do studio?"), /31,40 m²/);
  assert.match(answerFromDocument("Qual o tamanho do apartamento de dois quartos?"), /58,25 m²/);
  assert.match(answerFromDocument("Qual o tamanho da cobertura?"), /102,10 m²/);
});
