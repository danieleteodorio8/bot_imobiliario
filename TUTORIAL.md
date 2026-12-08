# Tutorial: configurar e executar o bot de demonstração localmente

Este pacote inclui o bot, a base de conhecimento fictícia do empreendimento de exemplo, suporte opcional à Gemini API e um modo de polling para testar no Telegram sem publicar uma URL HTTPS.

> Todos os dados de empreendimento usados neste projeto são fictícios e servem apenas para demonstração.

## 1. Requisitos e extração

Instale Node.js 22.9 ou superior. O projeto não precisa de dependências externas para iniciar; os comandos usam módulos nativos do Node.js. Extraia o ZIP e abra um terminal dentro da pasta do projeto.

No Windows PowerShell, copie o arquivo de exemplo com:

```powershell
Copy-Item .env.example .env
```

No macOS ou Linux, use:

```bash
cp .env.example .env
```

Abra `.env` em um editor de texto. Preencha `TELEGRAM_BOT_TOKEN` com o token do BotFather e `GEMINI_API_KEY` com a chave da Gemini API. Mantenha `AI_PROVIDER=gemini` e `GEMINI_MODEL=gemini-3.8-flash`, ou escolha outro modelo ativo listado pela documentação oficial [3]. A Gemini API autentica a chamada no backend com o cabeçalho `x-goog-api-key`; por segurança, mantenha a chave em variável de ambiente e não a coloque no código, no navegador, no Git ou em mensagens [1].

Para criar ou consultar uma chave, siga as instruções oficiais do [Google AI Studio](https://ai.google.dev/gemini-api/docs/api-key). A chave do bot do Telegram e a chave Gemini são valores diferentes.

## 2. Instalar e iniciar

Dentro da pasta do projeto, instale as dependências descritas pelo lockfile e inicie o modo local:

```bash
npm ci
npm run start:polling
```

No primeiro início, o modo polling remove o webhook que estiver registrado no bot, **sem descartar as mensagens pendentes**. Isso é necessário porque o Telegram não usa webhook e polling ao mesmo tempo. Enquanto o comando estiver rodando, mantenha esse terminal aberto: o seu computador receberá as mensagens. O modo local não fica disponível 24 horas por dia se o computador ou o processo for desligado.

Com o processo iniciado, abra o bot no Telegram e envie `/start`. Depois, teste uma pergunta como “Quais são as tipologias e metragens das unidades?”. O bot deve informar studios de 31,40 m², apartamentos de 2 quartos de 58,25 m² e coberturas de 102,10 m². O endpoint local `http://localhost:3000/health` deve responder com `{"ok":true,...}`.

Para encerrar, volte ao terminal e pressione `Ctrl+C`.

## 3. Usar outro provedor de IA

A configuração padrão deste arquivo de exemplo é Gemini. O servidor também preserva a opção Manus para uso no WebDev: defina `AI_PROVIDER=manus` para selecioná-la quando as credenciais do runtime Manus estiverem disponíveis. Para executar localmente com Gemini, mantenha `AI_PROVIDER=gemini` e a chave válida em `GEMINI_API_KEY`.

O modelo padrão é `gemini-3.8-flash`. Para escolher outro, altere `GEMINI_MODEL` em `.env`; confirme antes se o ID permanece ativo na lista oficial [3]. A integração chama `models.generateContent` uma vez por pergunta, envia a instrução em `systemInstruction`, a pergunta e os trechos relevantes em `contents`, e lê o texto da resposta em `candidates` [2]. Cada chamada é independente, sem envio de histórico de conversas.

A base local em `src/knowledge.js` continua sendo a fonte factual do bot. Quando a pergunta não encontrar trecho relevante ou a IA não estiver disponível, o bot usa respostas de segurança baseadas na própria base local.

## 4. Testes locais

Os testes usam somente o test runner nativo do Node.js. Eles não chamam a API Gemini nem precisam de uma chave real:

```bash
npm test
```

## 5. Webhook em hospedagem pública

Para executar o bot continuamente em uma hospedagem HTTPS, use `npm start` no servidor publicado, configure `TELEGRAM_BOT_TOKEN` e `BOT_SETUP_PASSWORD` como segredos de servidor e abra a página de ativação do projeto para registrar o webhook. Não execute `npm run start:polling` no servidor publicado: esse comando remove o webhook e transfere o recebimento das mensagens para polling local.

Depois de testar localmente, encerre o polling. Para voltar a receber mensagens na hospedagem pública, reabra a página HTTPS de ativação e registre o webhook novamente. O endereço de webhook precisa ser público e acessível pelo Telegram.

## Segurança e solução de problemas

O `.gitignore` exclui `.env` e variações; `.env.example` contém apenas marcadores de preenchimento. Nunca compacte, compartilhe ou publique seu `.env`. Se uma chave for exposta, revogue-a no serviço correspondente e crie outra.

Se o bot disser que não tem uma informação, confirme que `GEMINI_API_KEY` está preenchida, que `AI_PROVIDER=gemini` e que o processo foi reiniciado depois de salvar `.env`. Se a chamada Gemini falhar, o bot ainda responde com a alternativa determinística da base local. Para falhas de autenticação da Gemini, confira a chave e as restrições configuradas no Google AI Studio; a documentação oficial descreve os tipos de chave e as regras atuais [1].

Se o Telegram mostrar conflito de polling, encerre qualquer outra instância do bot que esteja usando `getUpdates` e deixe apenas um processo local ativo. Ao iniciar, `start:polling` remove o webhook antes de buscar atualizações.

## Documentação oficial

[1]: https://ai.google.dev/gemini-api/docs/api-key "Using Gemini API keys"
[2]: https://ai.google.dev/api/generate-content "Generating content API reference"
[3]: https://ai.google.dev/gemini-api/docs/models "Gemini API models"
