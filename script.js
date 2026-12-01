const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    navigation.classList.toggle("open", !expanded);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("open");
    });
  });
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const address = button.dataset.copy;
    const status = button.closest(".crypto-card")?.querySelector(".copy-status");
    try {
      await navigator.clipboard.writeText(address);
      if (status) status.textContent = "Адрес скопирован.";
      button.firstChild.textContent = "COPIED ";
    } catch {
      if (status) status.textContent = "Не удалось скопировать. Скопируйте адрес вручную.";
    }
  });
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
