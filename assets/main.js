
document.addEventListener("DOMContentLoaded", () => {
  // Mise à jour de l'année
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Menu mobile
  const toggle = document.querySelector(".toggle");
  const nav = document.querySelector("nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });
  }

  // Formulaire d'audit NELAR
  const form = document.querySelector("#audit-form");
  const note = document.querySelector("#form-note");

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const submitButton = form.querySelector('[type="submit"]');

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Envoi en cours...";
      }

      if (note) note.textContent = "";

      try {
        const response = await fetch(
          "https://formspree.io/f/xjywyzol",
          {
            method: "POST",
            body: new FormData(form),
            headers: {
              Accept: "application/json"
            }
          }
        );

        if (!response.ok) {
          throw new Error("Erreur lors de l'envoi");
        }

        form.reset();

        if (note) {
          note.textContent =
            "Merci ! Votre demande d'audit a bien été envoyée.";
        }
      } catch (error) {
        if (note) {
          note.textContent =
            "Échec de l'envoi. Veuillez réessayer.";
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = "Préparez ma demande";
        }
      }
    });
  }
});
