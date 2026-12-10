const recipeButtons = document.querySelectorAll(".show-recipe-btn");
const heroButton = document.getElementById("say-hello-btn");
const welcomeMessage = document.getElementById("welcome-message");

function showGaterMessage() {
  if (!welcomeMessage) {
    return;
  }

  const messageLength = welcomeMessage.textContent.length;

  if (messageLength > 0) {
    welcomeMessage.textContent = "";
    if (heroButton) {
      heroButton.setAttribute("aria-expanded", "false");
    }
  } else {
    welcomeMessage.textContent =
      "Welcome to GATER! This is my project to help people move away from the Standard American Diet and improve their metabolic health with real food. It’s what I did to reverse my diabetes, get off insulin, and reverse my early-stage kidney disease. As a side effect, I dropped 50 pounds without changing my exercise! Please enjoy these real dishes that have saved my life!";
    if (heroButton) {
      heroButton.setAttribute("aria-expanded", "true");
    }
  }
}

function toggleRecipe(event) {
  const button = event.currentTarget;
  const detailsId = button.getAttribute("aria-controls");
  const detailsPanel = document.getElementById(detailsId);

  if (!detailsPanel) {
    return;
  }

  const isHidden = Boolean(detailsPanel.hidden);

  if (isHidden) {
    detailsPanel.hidden = false;
    button.setAttribute("aria-expanded", "true");
    button.textContent = "Hide Recipe";
  } else {
    detailsPanel.hidden = true;
    button.setAttribute("aria-expanded", "false");
    button.textContent = "Show Recipe";
  }
}

if (heroButton) {
  heroButton.addEventListener("click", showGaterMessage);
}

recipeButtons.forEach(function (button) {
  button.textContent = "Show Recipe";
  button.addEventListener("click", toggleRecipe);
});
