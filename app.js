const shareButton = document.getElementById("share");
const statusMessage = document.getElementById("status");
let timer;

function announce(message) {
  statusMessage.textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => { statusMessage.textContent = ""; }, 3000);
}

shareButton.addEventListener("click", async () => {
  const url = new URL(window.location.href);
  url.hash = "";
  if (navigator.share && location.protocol !== "file:") {
    try {
      await navigator.share({ title: "Ontas BB", url: url.href });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(url.href);
    announce("Enlace copiado");
  } catch {
    window.prompt("Copia el enlace de la página", url.href);
  }
});
const typedTitle = document.getElementById("typed-title");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let typingTimer;

function startTyping() {
  clearTimeout(typingTimer);
  if (!typedTitle) return;
  const title = "Ontas BB";
  typedTitle.textContent = title;
  if (motionPreference.matches) return;

  let length = title.length;
  let deleting = true;

  function tick() {
    length += deleting ? -1 : 1;
    typedTitle.textContent = title.slice(0, length);
    if (length === 0) {
      deleting = false;
      typingTimer = setTimeout(tick, 450);
    } else if (length === title.length) {
      deleting = true;
      typingTimer = setTimeout(tick, 2200);
    } else {
      typingTimer = setTimeout(tick, deleting ? 105 : 170);
    }
  }

  typingTimer = setTimeout(tick, 2200);
}

startTyping();
motionPreference.addEventListener("change", startTyping);