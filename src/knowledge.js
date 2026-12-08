const chunks = [
  {
    id: "empreendimento-e-localizacao",
    keywords: ["aurora", "verde", "empreendimento", "projeto", "informacao", "informacoes", "jardim", "acacias", "localizacao", "onde", "rooftop", "lazer", "piscina", "aquecida", "carro eletrico", "carros eletricos", "bicicletario", "aquecimento solar", "energia"],
    text: "O Residencial Aurora Verde é um projeto moderno, pensado para praticidade e conforto, no bairro Jardim das Acácias. Conta com rooftop com espaço gourmet e piscina aquecida, bicicletário, infraestrutura para carros elétricos e aquecimento solar."
  },
  {
    id: "tipologias-e-metragens",
    keywords: ["planta", "plantas", "tipologia", "tipologias", "unidade", "unidades", "studio", "studios", "apartamento", "apartamentos", "quarto", "quartos", "dois", "dormitorio", "dormitorios", "cobertura", "coberturas", "metragem", "metragens", "tamanho", "tamanhos", "dimensao", "dimensoes", "m2"],
    text: "As opções de plantas são studios de 31,40 m², apartamentos de 2 quartos com 58,25 m² e coberturas de 102,10 m²."
  },
  {
    id: "valores-studios",
    keywords: ["preco", "precos", "valor", "valores", "custa", "custam", "studio", "studios", "parcela", "parcelas", "mensal", "189", "mil", "reais"],
    text: "Há studios a partir de R$ 189 mil, com parcelas a partir de R$ 540. Os valores e as condições variam conforme a unidade e a forma de pagamento."
  },
  {
    id: "valores-dois-quartos",
    keywords: ["preco", "precos", "valor", "valores", "custa", "apartamento", "apartamentos", "quarto", "quartos", "dois", "2", "parcela", "parcelas", "mensal", "279", "1290", "mil", "reais"],
    text: "Apartamentos de 2 quartos aparecem a partir de R$ 279 mil, com parcelas a partir de R$ 1.290. Os valores e as condições variam conforme a unidade, a forma de pagamento e o perfil de financiamento; não há uma tabela atualizada aqui."
  },
  {
    id: "condicoes-de-pagamento",
    keywords: ["entrada", "condicao", "condicoes", "pagamento", "parcela", "parcelas", "valor", "valores", "preco", "precos", "custa", "reais"],
    text: "As condições de pagamento podem incluir entrada e parcelas, e variam conforme a unidade escolhida. Não há uma tabela atualizada aqui; um corretor pode confirmar as condições vigentes."
  },
  {
    id: "financiamento",
    keywords: ["financiamento", "financiar", "financiado", "banco", "bancos", "programa habitacional", "subsidio", "subsídio", "recursos proprios", "recursos próprios", "perfil"],
    text: "O Residencial Aurora Verde pode ser financiado por bancos parceiros e, dependendo do perfil, por programas habitacionais. As condições dependem da unidade e do perfil de financiamento."
  },
  {
    id: "entrega-e-cronograma",
    keywords: ["entrega", "entregue", "previsao", "quando", "data", "pronto", "morar", "obra", "construcao", "cronograma", "na planta"],
    text: "O Residencial Aurora Verde ainda será entregue, não está pronto para morar e está em comercialização na planta. A data de entrega precisa ser confirmada com um corretor."
  },
  {
    id: "atendimento",
    keywords: ["corretor", "contato", "visita", "decorado", "agendar", "atendimento", "ajuda", "falar", "encaminhar"],
    text: "Um corretor pode confirmar valores, condições de financiamento e previsão de entrega, apresentar as opções disponíveis e, se houver interesse, agendar uma visita ao decorado. Não há telefone ou link de contato informado aqui."
  }
];

const stopWords = new Set([
  "a", "as", "o", "os", "um", "uma", "uns", "umas", "de", "do", "da", "dos", "das", "e", "ou", "em", "no", "na", "nos", "nas", "para", "por", "com", "sem", "que", "qual", "quais", "quanto", "quanta", "quando", "onde", "como", "tem", "ter", "ser", "sao", "foi", "me", "quero", "gostaria", "pode", "poderia", "sobre", "esse", "essa", "isso", "ele", "ela", "vocês", "voces"
]);

export function normalizeText(value) {
  return String(value ?? "")
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function retrieveKnowledge(question, limit = 4) {
  const normalized = normalizeText(question);
  const words = new Set(normalized.split(/\s+/).filter((word) => word.length > 2 && !stopWords.has(word)));
  if (!words.size) return [];

  const scored = chunks.map((chunk) => {
    let score = 0;
    for (const keyword of chunk.keywords) {
      const normalizedKeyword = normalizeText(keyword);
      if (!normalizedKeyword) continue;
      if (normalized.includes(normalizedKeyword)) {
        score += normalizedKeyword.includes(" ") ? 2.5 : 1.25;
      } else if (!normalizedKeyword.includes(" ")) {
        for (const part of normalizedKeyword.split(" ")) {
          if (part.length > 2 && words.has(part)) score += 0.45;
        }
      }
    }
    return { ...chunk, score };
  }).filter((chunk) => chunk.score >= 0.45).sort((a, b) => b.score - a.score);

  if (!scored.length) return [];
  return scored.slice(0, limit);
}

export function answerFromDocument(question) {
  const q = normalizeText(question);
  const delivery = /\b(entrega|entregue|entregar|previsao|pronto|morar|obra|construcao|cronograma)\b/.test(q)
    || /\bna planta\b/.test(q)
    || (/\bquando\b/.test(q) && /\b(aurora|verde|empreendimento|receber|chaves)\b/.test(q));
  const price = /\b(preco|precos|valor|valores|custa|custam|parcela|parcelas|mensal|entrada|189|279|540|1290|mil|reais)\b/.test(q);
  const financing = /\b(financiamento|financiar|financiado|banco|bancos|programa habitacional|subsidio)\b/.test(q);
  const tipology = /\b(planta|plantas|tipologia|tipologias|unidade|unidades|metragem|metragens|tamanho|tamanhos|dimensao|dimensoes|m2|studio|studios|apartamento|apartamentos|quarto|quartos|cobertura|coberturas)\b/.test(q);
  const studio = /\b(studio|studios)\b/.test(q);
  const twoBedrooms = /\b(2 quartos|dois quartos|quartos|1290|279)\b/.test(q);
  const coverage = /\b(cobertura|coberturas)\b/.test(q);

  if (delivery) {
    return "O Residencial Aurora Verde ainda está em comercialização na planta e não está pronto para morar. A previsão de entrega precisa ser confirmada com um corretor.";
  }

  if (tipology && !price) {
    if (studio && !twoBedrooms && !coverage) return "Os studios têm 31,40 m².";
    if (twoBedrooms && !studio && !coverage) return "Os apartamentos de 2 quartos têm 58,25 m².";
    if (coverage && !studio && !twoBedrooms) return "As coberturas têm 102,10 m².";
    return "Temos três opções: studios de 31,40 m², apartamentos de 2 quartos com 58,25 m² e coberturas de 102,10 m².";
  }

  if (price && coverage) {
    return "As coberturas têm 102,10 m². Para preço e disponibilidade atuais, um corretor pode confirmar as opções.";
  }

  if (price && studio) {
    return "Temos studios a partir de R$ 189 mil, com parcelas a partir de R$ 540. Os valores e as condições variam conforme a unidade e a forma de pagamento; um corretor pode confirmar as opções atuais.";
  }

  if (price && twoBedrooms) {
    return "Os apartamentos de 2 quartos começam em R$ 279 mil, com parcelas a partir de R$ 1.290. Os valores podem variar conforme a unidade e a forma de pagamento; um corretor pode confirmar a condição atual.";
  }

  if (price) {
    return "Temos studios a partir de R$ 189 mil, com parcelas a partir de R$ 540, e apartamentos de 2 quartos a partir de R$ 279 mil, com parcelas a partir de R$ 1.290. Os valores e as condições variam; um corretor pode confirmar as opções atuais.";
  }

  if (financing) {
    return "O Residencial Aurora Verde pode ser financiado por bancos parceiros e, dependendo do seu perfil, por programas habitacionais. Um corretor pode confirmar as condições e analisar as opções.";
  }

  return null;
}

export function getKnowledgeText(items) {
  return items.map((item) => `[${item.id}] ${item.text}`).join("\n\n");
}

const naturalReplies = {
  "empreendimento-e-localizacao": "O Residencial Aurora Verde fica no bairro Jardim das Acácias e conta com rooftop com espaço gourmet e piscina aquecida, bicicletário, infraestrutura para carros elétricos e aquecimento solar.",
  "tipologias-e-metragens": "Temos studios de 31,40 m², apartamentos de 2 quartos com 58,25 m² e coberturas de 102,10 m².",
  "valores-studios": "Temos studios a partir de R$ 189 mil, com parcelas a partir de R$ 540. Os valores e as condições variam conforme a unidade e a forma de pagamento.",
  "valores-dois-quartos": "Os apartamentos de 2 quartos começam em R$ 279 mil, com parcelas a partir de R$ 1.290. Os valores variam conforme a unidade e a forma de pagamento.",
  "condicoes-de-pagamento": "As condições de pagamento podem incluir entrada e parcelas e variam conforme a unidade escolhida. Um corretor pode confirmar as condições vigentes.",
  financiamento: "O Residencial Aurora Verde pode ser financiado por bancos parceiros e, dependendo do seu perfil, por programas habitacionais.",
  "entrega-e-cronograma": "O Residencial Aurora Verde ainda está na planta e não está pronto para morar. A previsão de entrega precisa ser confirmada com um corretor.",
  atendimento: "Um corretor pode confirmar valores, financiamento e previsão de entrega, além de apresentar as opções disponíveis e agendar uma visita ao decorado."
};

export function documentFallback(items) {
  if (!items.length) {
    return "Não tenho essa informação por aqui sobre o Residencial Aurora Verde. Um corretor pode confirmar esse detalhe.";
  }
  const reply = items.slice(0, 2).map((item) => naturalReplies[item.id]).filter(Boolean).join(" ");
  return reply || "Posso te ajudar com informações sobre plantas, lazer, financiamento ou valores do Residencial Aurora Verde.";
}
