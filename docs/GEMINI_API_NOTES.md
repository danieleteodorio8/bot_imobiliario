# Referências da Gemini API

Consulta realizada em 21 de outubro de 2026.

A Gemini API aceita chamadas REST com a chave no cabeçalho `x-goog-api-key`; para um aplicativo local ou servidor, a documentação recomenda guardar a chave em variável de ambiente e nunca incluí-la no código enviado ao cliente ou no Git [1].

Para o bot, a implementação usa o endpoint `models.generateContent`, apropriado para a resposta única de cada pergunta. O corpo JSON pode conter `systemInstruction`, `contents` e `generationConfig`; a resposta de texto vem nos `candidates` [2].

O modelo padrão escolhido é `gemini-3.8-flash`, que a página oficial de modelos lista como estável. O modelo pode ser alterado com `GEMINI_MODEL` sem editar o código [3].

## Referências

[1]: https://ai.google.dev/gemini-api/docs/api-key "Using Gemini API keys"
[2]: https://ai.google.dev/api/generate-content "Generating content API reference"
[3]: https://ai.google.dev/gemini-api/docs/models "Gemini API models"
