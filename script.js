const copyButtons = document.querySelectorAll("[data-copy]");
const copyStatus = document.querySelector("#copy-status");
const copyMessages = {
  phone: "Numer telefonu skopiowany do schowka.",
  email: "Adres e-mail skopiowany do schowka.",
  failure: "Kopiowanie się nie udało. Zaznacz i skopiuj tekst ręcznie.",
};

async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const temporaryInput = document.createElement("textarea");
  temporaryInput.value = value;
  temporaryInput.setAttribute("readonly", "");
  temporaryInput.style.position = "fixed";
  temporaryInput.style.opacity = "0";
  document.body.append(temporaryInput);
  temporaryInput.select();
  const copied = document.execCommand("copy");
  temporaryInput.remove();

  if (!copied) {
    throw new Error("Copy command was not accepted.");
  }
}

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await copyText(button.dataset.copy);
      copyStatus.textContent = copyMessages[button.dataset.copyType];
    } catch {
      copyStatus.textContent = copyMessages.failure;
    }
  });
});
