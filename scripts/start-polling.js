// Este comando é destinado a testes locais. O servidor remove o webhook
// existente ao iniciar o polling, sem descartar atualizações pendentes.
process.env.TELEGRAM_MODE = "polling";
await import("../server.js");
