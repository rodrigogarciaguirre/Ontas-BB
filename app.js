const shareButtons = document.querySelectorAll("[data-share]");
const statusMessage = document.getElementById("status");
let toastTimer;
let hideTimer;

function announce(message) {
  if (!statusMessage) return;
  clearTimeout(toastTimer);
  clearTimeout(hideTimer);
  statusMessage.textContent = message;
  // Trigger transition on next frame when newly populated
  requestAnimationFrame(() => {
    statusMessage.classList.add("is-visible");
  });
  toastTimer = setTimeout(() => {
    statusMessage.classList.remove("is-visible");
    hideTimer = setTimeout(() => {
      statusMessage.textContent = "";
    }, 220);
  }, 3000);
}

async function handleShare() {
  if (navigator.vibrate) {
    navigator.vibrate(10);
  }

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
}

shareButtons.forEach((button) => {
  button.addEventListener("click", handleShare);
});

// Active state for mobile bottom navigation
const mobileNavLinks = document.querySelectorAll(".mobile-nav a[data-nav]");
const videosSection = document.getElementById("videos");

function setActiveNav(key) {
  mobileNavLinks.forEach((link) => {
    const isActive = link.dataset.nav === key;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if (videosSection && mobileNavLinks.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      setActiveNav(entry.isIntersecting ? "videos" : "inicio");
    },
    {
      rootMargin: "-35% 0px -45% 0px",
      threshold: 0,
    }
  );
  observer.observe(videosSection);
}

// Typewriter title animation (respects reduced motion and pauses in background tabs)
const typedTitle = document.getElementById("typed-title");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let typingTimer;

function startTyping() {
  clearTimeout(typingTimer);
  if (!typedTitle) return;

  const title = "Ontas BB";
  typedTitle.textContent = title;
  if (motionPreference.matches || document.hidden) return;

  let length = title.length;
  let deleting = true;

  function tick() {
    if (document.hidden || motionPreference.matches) {
      typedTitle.textContent = title;
      return;
    }
    length += deleting ? -1 : 1;
    typedTitle.textContent = title.slice(0, length);

    if (length === 0) {
      deleting = false;
      typingTimer = setTimeout(tick, 450);
    } else if (length === title.length) {
      deleting = true;
      typingTimer = setTimeout(tick, 2400);
    } else {
      typingTimer = setTimeout(tick, deleting ? 95 : 155);
    }
  }

  typingTimer = setTimeout(tick, 2400);
}

startTyping();
motionPreference.addEventListener("change", startTyping);
document.addEventListener("visibilitychange", startTyping);
