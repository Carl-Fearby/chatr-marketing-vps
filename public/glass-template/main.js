const nav = document.querySelector("nav"),
  menu = document.querySelector("#toggle");
if (window.parent !== window && !document.documentElement.classList.contains("header-only")) {
  window.addEventListener("wheel", (event) => {
    if (document.querySelector("dialog[open]")?.contains(event.target)) return;
    try {
      window.parent.scrollBy(event.deltaX, event.deltaY);
      event.preventDefault();
    } catch {
      // Leave the iframe's native scrolling in place when embedded elsewhere.
    }
  }, { passive: false });
}
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link) return;
  event.preventDefault();
  window.top.location.href =
    link.getAttribute("href") === "./index.html"
      ? new URL("/", window.location.origin).href
      : link.href;
});
const authToggle = document.querySelector("#auth-toggle"),
  authMenu = document.querySelector("#auth-menu"),
  authProfile = document.querySelector("#auth-profile"),
  authProfileBadge = document.querySelector("#auth-profile-badge"),
  authProfileName = document.querySelector("#auth-profile-name"),
  authProfileUsername = document.querySelector("#auth-profile-username"),
  authAvatarIcon = document.querySelector(".avatar-icon"),
  authAvatarInitials = document.querySelector("#auth-avatar-initials");
const isEmbedded = () => window.parent !== window;
function showMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  if (open) setAuthMenu(false);
  notifyNav();
}
function setAuthMenu(open) {
  if (!authMenu || !authToggle) return;
  authMenu.hidden = !open;
  authToggle.setAttribute("aria-expanded", String(open));
  if (open) {
    document.querySelectorAll("nav details").forEach((d) => { d.open = false; });
  }
  notifyNav();
}
function notifyNav() {
  if (!document.documentElement.classList.contains("header-only")) return;
  const navPanel = nav.classList.contains("open")
    ? nav
    : document.querySelector("nav details[open] div, nav details[data-hover=\"true\"] div");
  const authOpen = authMenu && !authMenu.hidden;
  const panel = authOpen ? authMenu : navPanel;
  const box = panel?.getBoundingClientRect();
  window.parent.postMessage({
    source: "chatr-glass-nav",
    expanded: !!box,
    bounds: box && {
      headerBottom: document.querySelector("header").getBoundingClientRect().bottom,
      left: box.left,
      right: box.right,
      bottom: box.bottom,
    },
  }, "*");
}
function readStoredUser() {
  try {
    const token = localStorage.getItem("token");
    const raw = localStorage.getItem("user");
    if (!token || !raw) return null;
    const user = JSON.parse(raw);
    return user && typeof user === "object" ? user : null;
  } catch {
    return null;
  }
}
function getInitials(user) {
  const first = (user.firstName || "").trim();
  const last = (user.lastName || "").trim();
  if (first || last) return ((first[0] || "") + (last[0] || "")).toUpperCase();
  const name = String(user.displayName || user.username || user.email || "U").trim();
  const parts = name.split(/[\s._-]+/).filter(Boolean);
  return ((parts[0]?.[0] || "") + (parts[1]?.[0] || parts[0]?.[1] || "")).toUpperCase() || "U";
}
function getDisplayName(user) {
  const full = [user.firstName, user.lastName].filter(Boolean).join(" ").trim();
  return user.displayName || full || user.username || "Chatr user";
}
function applyAuthState(user) {
  if (!authToggle || !authMenu) return;
  const loggedIn = !!user;
  const loginItem = authMenu.querySelector('[data-auth-action="login"]');
  const registerItem = authMenu.querySelector('[data-auth-action="register"]');
  const openAppItem = authMenu.querySelector('[data-auth-action="open-app"]');
  const logoutItem = authMenu.querySelector('[data-auth-action="logout"]');
  if (authAvatarIcon) authAvatarIcon.hidden = loggedIn;
  if (authAvatarInitials) {
    authAvatarInitials.hidden = !loggedIn;
    authAvatarInitials.textContent = loggedIn ? getInitials(user) : "";
  }
  if (authProfile) authProfile.hidden = !loggedIn;
  if (loggedIn) {
    const initials = getInitials(user);
    const displayName = getDisplayName(user);
    if (authProfileBadge) authProfileBadge.textContent = initials;
    if (authProfileName) authProfileName.textContent = displayName;
    if (authProfileUsername) authProfileUsername.textContent = user.username ? `@${user.username}` : (user.email || "");
    authToggle.setAttribute("aria-label", `Account menu for ${displayName}`);
  } else {
    authToggle.setAttribute("aria-label", "Account menu");
  }
  if (loginItem) loginItem.hidden = loggedIn;
  if (registerItem) registerItem.hidden = loggedIn;
  if (openAppItem) openAppItem.hidden = !loggedIn;
  if (logoutItem) logoutItem.hidden = !loggedIn;
  if (!loggedIn && authMenu && !authMenu.hidden) {
    authMenu.hidden = true;
    authToggle.setAttribute("aria-expanded", "false");
  }
  notifyNav();
}
if (authToggle && authMenu) {
  authToggle.onclick = (event) => {
    event.stopPropagation();
    setAuthMenu(authMenu.hidden);
  };
  authMenu.addEventListener("click", (event) => {
    const item = event.target.closest("[data-auth-action]");
    if (!item) return;
    event.preventDefault();
    event.stopPropagation();
    const action = item.getAttribute("data-auth-action");
    setAuthMenu(false);
    if (isEmbedded()) {
      window.parent.postMessage({ source: "chatr-glass-auth", action }, "*");
    } else if (action === "login" || action === "register") {
      window.top.location.href = "/";
    } else if (action === "open-app") {
      window.top.location.href = "https://app.chatr-app.online/app";
    } else if (action === "logout") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      applyAuthState(null);
    }
  });
  window.addEventListener("message", (event) => {
    if (event.source !== window.parent) return;
    if (event.data?.source === "chatr-glass-auth" && event.data?.type === "state") {
      applyAuthState(event.data.user || null);
    }
  });
  window.addEventListener("storage", () => applyAuthState(readStoredUser()));
  applyAuthState(readStoredUser());
}
document.querySelectorAll("nav details").forEach((details) => {
  let hoverCloseTimer;
  details.addEventListener("toggle", notifyNav);
  if (window.matchMedia("(hover: hover) and (min-width: 951px)").matches) {
    details.addEventListener("pointerover", (event) => {
      if (details.contains(event.relatedTarget)) return;
      window.clearTimeout(hoverCloseTimer);
      details.open = true;
      details.dataset.hover = "true";
      notifyNav();
    });
    details.addEventListener("pointerout", (event) => {
      if (details.contains(event.relatedTarget)) return;
      window.clearTimeout(hoverCloseTimer);
      hoverCloseTimer = window.setTimeout(() => {
        details.open = false;
        delete details.dataset.hover;
        notifyNav();
      }, 220);
    });
  }
});
menu.onclick = () => showMenu(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  document.querySelectorAll("details").forEach((d) => {
    if (!d.contains(e.target)) d.open = false;
  });
  if (!e.target.closest("nav,#toggle")) showMenu(false);
  if (!e.target.closest(".auth")) setAuthMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const expanded = document.querySelector("details[open]");
  if (authMenu && !authMenu.hidden) {
    setAuthMenu(false);
    authToggle?.focus();
  } else if (expanded) {
    expanded.open = false;
    expanded.querySelector("summary").focus();
  } else if (nav.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});
const modal = document.querySelector("dialog"),
  input = modal.querySelector("input"),
  thread = modal.querySelector(".thread");
document.querySelector("#demo").onclick = () => {
  modal.showModal();
  input.focus();
};
document.querySelector("#close").onclick = () => modal.close();
modal.querySelector("form").onsubmit = (e) => {
  e.preventDefault();
  if (!input.value.trim()) return;
  const p = document.createElement("p");
  p.className = "mine";
  p.textContent = input.value;
  thread.append(p);
  input.value = "";
  input.focus();
  thread.scrollTop = thread.scrollHeight;
};
