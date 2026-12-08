const form = document.querySelector("#setup-form");
const passwordInput = document.querySelector("#setup-password");
const button = document.querySelector("#setup-button");
const status = document.querySelector("#status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  button.disabled = true;
  status.className = "status";
  status.textContent = "Conectando ao Telegram…";

  try {
    const response = await fetch("/api/setup-webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({
        password: passwordInput.value,
        origin: window.location.origin
      })
    });
    const result = await response.json();
    if (!response.ok || result?.ok !== true) {
      throw new Error(result?.message || "Não foi possível ativar o bot.");
    }
    passwordInput.value = "";
    status.className = "status success";
    status.textContent = result.message;
  } catch (error) {
    status.className = "status error";
    status.textContent = error instanceof Error ? error.message : "Falha ao configurar o webhook.";
  } finally {
    button.disabled = false;
  }
});
