"use strict";

(() => {
  const dialog = document.getElementById("checkout-dialog");
  if (dialog instanceof HTMLDialogElement) {
    const planOutput = document.getElementById("selected-plan");
    const priceOutput = document.getElementById("selected-price");
    const checkoutStatus = document.getElementById("checkout-status");
    const simulateButton = document.getElementById("simulate-order");

    document.querySelectorAll(".license-button").forEach((button) => {
      button.addEventListener("click", () => {
        planOutput.textContent = button.dataset.plan || "Plan";
        priceOutput.textContent = button.dataset.price || "Preis folgt";
        checkoutStatus.textContent = "";
        simulateButton.disabled = false;
        simulateButton.textContent = "Bestellung jetzt simulieren";
        dialog.showModal();
      });
    });

    simulateButton.addEventListener("click", () => {
      checkoutStatus.textContent = "Demo-Checkout: Bestellung simuliert. Es wurde nichts gekauft und nichts übertragen.";
      simulateButton.disabled = true;
      simulateButton.textContent = "Simulation abgeschlossen";
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  const contactForm = document.getElementById("contact-form");
  if (contactForm instanceof HTMLFormElement) {
    const status = document.getElementById("contact-status");
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      status.textContent = "Demo: Nachricht angenommen. Es wurden keine Daten versendet oder gespeichert.";
      status.focus();
    });
  }
})();
