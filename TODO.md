# TODO — Bot imobiliário de demonstração

> Todos os dados de empreendimento deste repositório são fictícios e servem apenas para demonstração.

## Respostas documentais
- [ ] Após a ativação pública autorizada, o bot atende em português brasileiro às mensagens recebidas de usuários que iniciarem conversa com ele.
- [x] As respostas são naturais e diretas: não dizem “o material lista”, “segundo o PDF” ou “pelo trecho fornecido”; apresentam as informações como numa conversa de atendimento, sem perder precisão.
- [x] As respostas usam exclusivamente trechos da base local em `src/knowledge.js`; o projeto não consulta fontes externas nem salva histórico de conversas.
- [x] O conteúdo recuperável inclui a localização no bairro fictício Jardim das Acácias; rooftop com espaço gourmet; piscina aquecida; bicicletário; infraestrutura para carros elétricos; aquecimento solar; studios de 31,40 m²; apartamentos de 2 quartos de 58,25 m²; e coberturas de 102,10 m².
- [x] Perguntas sobre “tipologia”, “unidade”, “planta”, “metragem” e termos equivalentes reconhecem as três opções e suas metragens; perguntas específicas sobre studio, apartamento de 2 quartos ou cobertura recebem a metragem correspondente.
- [x] Se a informação não estiver disponível, o bot diz naturalmente que não tem esse detalhe por ali e recomenda confirmar com um corretor, sem falar em “material”, “documento” ou “trechos”.
- [x] O bot não afirma uma data de entrega; diz de forma natural que a previsão precisa ser confirmada com um corretor.
- [x] Os valores são apresentados com ressalva de variação, sem serem tratados como tabela atualizada. A base de demonstração usa studios a partir de R$ 189 mil, unidades de 2 quartos a partir de R$ 279 mil, parcelas a partir de R$ 540 e parcelas de 2 quartos a partir de R$ 1.290, sempre recomendando confirmação atual.
- [x] A resposta sobre financiamento é genérica: bancos parceiros e, dependendo do perfil, programas habitacionais; elegibilidade e condições devem ser confirmadas.
- [x] O bot não promete pedir, chamar ou encaminhar algo a um corretor, enviar plantas, verificar disponibilidade ou agendar visita, pois não executa essas ações.

## Integração e proteção
- [x] O servidor implementa webhook Telegram, endpoint `/health` e página de ativação sem exigir processo de polling persistente.
- [x] O token do bot e a senha de ativação são lidos de variáveis de ambiente; não estão no código, arquivos versionados ou logs.
- [x] A configuração inicial do webhook exige a senha administrativa, e o endpoint de mensagens valida um segredo de webhook derivado no servidor.
- [ ] Publicar o serviço com autorização e registrar o endereço HTTPS publicado no Telegram; em seguida, validar uma conversa na versão pública.

## Simplicidade operacional
- [x] O fluxo de perguntas e respostas funciona sem banco de dados obrigatório.
- [x] O histórico das conversas não é persistido.
