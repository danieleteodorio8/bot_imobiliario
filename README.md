# Bot imobiliário de demonstração (Telegram)

Bot de atendimento de exemplo para o empreendimento fictício **Residencial Aurora Verde**, com respostas em português brasileiro baseadas exclusivamente em uma base de conhecimento local. O projeto usa webhook Telegram, sem banco de dados e sem histórico persistente de conversa.

> **Aviso:** todos os dados de empreendimento, valores, metragens, localização e nomes de marca deste repositório são **fictícios** e existem apenas para fins de demonstração técnica. Nenhuma informação aqui deve ser usada como oferta imobiliária real.

## Execução local

Instale Node.js 22.9 ou superior, copie `.env.example` para `.env` e preencha o token do BotFather e a chave Gemini. Rode `npm ci` e depois `npm run start:polling`. O modo polling remove o webhook atual sem descartar atualizações pendentes e mantém o bot conectado enquanto o terminal estiver aberto. Leia [TUTORIAL.md](TUTORIAL.md) antes de começar.

Para perguntas com Gemini, mantenha `AI_PROVIDER=gemini` e `GEMINI_MODEL=gemini-3.8-flash`. O provedor Manus continua disponível no WebDev quando `AI_PROVIDER=manus`.

## Estrutura

- `server.js`: servidor HTTP, health check, integração com Telegram, proteção de webhook, seleção de IA e polling local.
- `src/knowledge.js`: base de conhecimento fictícia e recuperação local dos trechos.
- `src/gemini.js`: cliente REST da Gemini API executado no servidor.
- `public/`: página protegida de ativação do webhook e arquivos estáticos.
- `scripts/start-polling.js`: entrada para testar o bot localmente com polling.
- `test/`: testes locais sem chaves reais e sem chamadas externas.
- `TUTORIAL.md`: passos completos para configurar, executar e solucionar problemas.
- `TODO.md`: critérios de produto ainda em acompanhamento.

## Fonte de informação

A IA não consulta a internet nem o PDF em tempo de execução. Ela recebe apenas os trechos recuperados da base local em `src/knowledge.js` e é instruída a responder exclusivamente com base neles. As informações existentes são: localização no bairro fictício Jardim das Acácias, amenities, metragens (31,40 m² / 58,25 m² / 102,10 m²), valores de referência e condições de financiamento genéricas. Qualquer alteração de conteúdo deve ser feita diretamente nesse arquivo.

## Segredos de servidor

No WebDev, o ambiente recebe `TELEGRAM_BOT_TOKEN` e `BOT_SETUP_PASSWORD` pelo gerenciador seguro; o provedor Manus usa as credenciais do runtime. No uso local, os valores ficam somente no arquivo `.env`, que está excluído pelo `.gitignore`. Nunca coloque tokens ou chaves no código, no Git, no ZIP ou em mensagens.

O `.env.example` contém apenas marcadores de preenchimento. Se uma credencial real for exposta acidentalmente, revogue-a no serviço correspondente e gere outra.

## Execução e ativação

1. Inicie o servidor com `npm start`; ele escuta na porta `PORT` (padrão `3000`).
2. Publique o projeto em HTTPS.
3. Abra a página publicada, informe a senha administrativa criada no campo seguro e clique em **Ativar webhook**.
4. Abra o bot no Telegram e envie `/start`.

A rota `GET /health` responde sem autenticação para checagem do serviço. A configuração de webhook usa uma senha de solicitação protegida e um segredo derivado no servidor para validar as atualizações do Telegram. O token nunca é exibido pela aplicação.
