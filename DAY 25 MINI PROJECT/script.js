"use strict";

/* All persistent keys are grouped here and use the required portfolio. prefix. */
const KEYS = {
  theme: "portfolio.theme",
  filter: "portfolio.filter",
  draft: "portfolio.draft",
  guestbook: "portfolio.guestbook",
  visits: "portfolio.visits",
  lastVisit: "portfolio.lastVisit",
  sessionCounted: "portfolio.sessionCounted"
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    console.warn("Could not load storage key:", key, error);
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn("Could not save storage key:", key, error);
    return false;
  }
}

function safeGet(key) {
  try { return localStorage.getItem(key); }
  catch (error) { console.warn("Storage unavailable:", error); return null; }
}
function safeSet(key, value) {
  try { localStorage.setItem(key, value); return true; }
  catch (error) { console.warn("Storage unavailable:", error); return false; }
}
function safeRemove(key) {
  try { localStorage.removeItem(key); }
  catch (error) { console.warn("Storage unavailable:", error); }
}

function initTheme() {
  const button = document.querySelector("#theme-toggle");
  if (!button) return;
  const savedTheme = loadJSON(KEYS.theme, null);
  const initialTheme = savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  function applyTheme(theme) {
    const dark = theme === "dark";
    document.documentElement.classList.toggle("dark", dark);
    button.textContent = dark ? "Light mode" : "Dark mode";
    button.setAttribute("aria-pressed", String(dark));
  }
  applyTheme(initialTheme);
  button.addEventListener("click", () => {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    applyTheme(next);
    saveJSON(KEYS.theme, next);
  });
}

function initMenu() {
  const button = document.querySelector("#menu-btn");
  const nav = document.querySelector("#main-nav");
  if (!button || !nav) return;
  const close = () => {
    nav.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
  };
  button.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", close));
  document.addEventListener("keydown", event => { if (event.key === "Escape") close(); });
  window.addEventListener("resize", () => { if (window.innerWidth >= 768) close(); });
}

function initBackToTop() {
  const button = document.querySelector("#back-to-top");
  if (!button) return;
  const update = () => button.classList.toggle("visible", window.scrollY > 300);
  window.addEventListener("scroll", update);
  update();
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function initFilters() {
  const buttons = [...document.querySelectorAll(".filter-btn")];
  const cards = [...document.querySelectorAll(".card")];
  const status = document.querySelector("#filter-status");
  if (!buttons.length || !cards.length) return;

  const stored = loadJSON(KEYS.filter, "all");
  const valid = buttons.some(button => button.dataset.filter === stored);
  const initial = valid ? stored : "all";

  function applyFilter(filter) {
    let visible = 0;
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === filter)));
    cards.forEach(card => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !matches);
      if (matches) visible += 1;
    });
    if (status) status.textContent = visible === 0 ? "No projects in this category." : "";
  }
  applyFilter(initial);
  buttons.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    applyFilter(filter);
    saveJSON(KEYS.filter, filter);
  }));
}

function renderSkills() {
  const list = document.querySelector("#skill-list");
  if (!list) return;
  const skills = ["HTML", "CSS", "JavaScript", "Responsive Design", "Flexbox", "CSS Grid", "Git", "GitHub", "Accessibility"];
  skills.forEach(skill => {
    const item = document.createElement("li");
    item.className = "skill-chip";
    item.textContent = skill;
    list.append(item);
  });
}

function initFooterYear() {
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
}

function initContactForm() {
  const form = document.querySelector("#contact-form");
  const name = document.querySelector("#name");
  const email = document.querySelector("#email");
  const message = document.querySelector("#message");
  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const messageError = document.querySelector("#message-error");
  const counter = document.querySelector("#counter");
  const status = document.querySelector("#form-status");
  const draftStatus = document.querySelector("#draft-status");
  const clearButton = document.querySelector("#clear-draft");
  if (!form || !name || !email || !message || !nameError || !emailError || !messageError || !counter || !draftStatus || !clearButton) return;

  let saveTimer = null;
  let statusTimer = null;

  function updateCounter() {
    const length = message.value.length;
    counter.textContent = `${length} / 300`;
    counter.classList.toggle("warning", 300 - length < 20);
  }
  function showDraftSaved() {
    draftStatus.textContent = "Draft saved";
    if (statusTimer !== null) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { draftStatus.textContent = ""; }, 2000);
  }
  function saveDraft() {
    const draft = { name: name.value, email: email.value, message: message.value };
    if (saveJSON(KEYS.draft, draft)) showDraftSaved();
  }
  function scheduleSave() {
    if (saveTimer !== null) clearTimeout(saveTimer);
    saveTimer = setTimeout(saveDraft, 300);
  }

  const draft = loadJSON(KEYS.draft, null);
  if (draft && typeof draft === "object" && !Array.isArray(draft)) {
    name.value = typeof draft.name === "string" ? draft.name : "";
    email.value = typeof draft.email === "string" ? draft.email : "";
    message.value = typeof draft.message === "string" ? draft.message : "";
  }
  updateCounter();

  [name, email, message].forEach(input => input.addEventListener("input", () => {
    updateCounter();
    scheduleSave();
  }));

  clearButton.addEventListener("click", () => {
    if (saveTimer !== null) clearTimeout(saveTimer);
    form.reset();
    safeRemove(KEYS.draft);
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    draftStatus.textContent = "Draft cleared";
    updateCounter();
    if (statusTimer !== null) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { draftStatus.textContent = ""; }, 2000);
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const cleanName = name.value.trim();
    const cleanEmail = email.value.trim();
    const cleanMessage = message.value.trim();
    const at = cleanEmail.indexOf("@");
    const dot = cleanEmail.indexOf(".", at + 1);
    const validEmail = !cleanEmail.includes(" ") && at > 0 && dot > at + 1 && dot < cleanEmail.length - 1;

    nameError.textContent = cleanName ? "" : "Please enter your name.";
    emailError.textContent = validEmail ? "" : "Please enter a valid email address.";
    messageError.textContent = cleanMessage.length >= 10 ? "" : "Message must be at least 10 characters.";

    if (!cleanName) { name.focus(); return; }
    if (!validEmail) { email.focus(); return; }
    if (cleanMessage.length < 10) { message.focus(); return; }

    if (saveTimer !== null) clearTimeout(saveTimer);
    safeRemove(KEYS.draft);
    form.reset();
    updateCounter();
    draftStatus.textContent = "";
    if (status) status.textContent = `Thanks, ${cleanName}! Your message was received.`;
  });
}

function timeAgo(isoDate) {
  const date = new Date(isoDate);
  const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (!Number.isFinite(date.getTime())) return "Unknown time";
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} minute(s) ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hour(s) ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)} day(s) ago`;
  return `${Math.floor(seconds / 604800)} week(s) ago`;
}

function initGuestbook() {
  const form = document.querySelector("#guest-form");
  const nameInput = document.querySelector("#guest-name");
  const messageInput = document.querySelector("#guest-message");
  const nameError = document.querySelector("#guest-name-error");
  const messageError = document.querySelector("#guest-message-error");
  const list = document.querySelector("#guest-list");
  const count = document.querySelector("#guest-count");
  const clearButton = document.querySelector("#guest-clear");
  const counter = document.querySelector("#guest-counter");
  if (!form || !nameInput || !messageInput || !nameError || !messageError || !list || !count || !clearButton || !counter) return;

  const stored = loadJSON(KEYS.guestbook, []);
  let entries = Array.isArray(stored)
    ? stored.filter(item => item && typeof item === "object" &&
        (typeof item.id === "number" || typeof item.id === "string") &&
        typeof item.name === "string" && typeof item.message === "string" &&
        typeof item.createdAt === "string")
    : [];

  function saveAndRender() {
    saveJSON(KEYS.guestbook, entries);
    render();
  }

  function render() {
    list.replaceChildren();
    count.textContent = `${entries.length} ${entries.length === 1 ? "note" : "notes"}`;
    if (entries.length === 0) {
      const empty = document.createElement("li");
      empty.textContent = "No notes yet. Be the first!";
      list.append(empty);
      return;
    }
    entries.forEach(entry => {
      const item = document.createElement("li");
      item.className = "guest-entry";
      const content = document.createElement("div");
      const author = document.createElement("strong");
      author.textContent = entry.name;
      const note = document.createElement("p");
      note.textContent = entry.message;
      const time = document.createElement("time");
      const date = new Date(entry.createdAt);
      time.className = "guest-time";
      time.textContent = timeAgo(entry.createdAt);
      if (Number.isFinite(date.getTime())) {
        time.dateTime = date.toISOString();
        time.title = date.toLocaleString("en-IN");
      }
      content.append(author, note, time);
      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "secondary-button delete-note";
      deleteButton.textContent = "Delete";
      deleteButton.dataset.id = String(entry.id);
      deleteButton.setAttribute("aria-label", `Delete note by ${entry.name}`);
      item.append(content, deleteButton);
      list.append(item);
    });
  }

  function updateCounter() {
    counter.textContent = `${messageInput.value.length} / 140`;
    counter.classList.toggle("warning", 140 - messageInput.value.length < 15);
  }
  updateCounter();
  messageInput.addEventListener("input", updateCounter);

  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    nameError.textContent = name.length >= 2 && name.length <= 40 ? "" : "Name must be 2 to 40 characters.";
    messageError.textContent = message.length >= 5 && message.length <= 140 ? "" : "Note must be 5 to 140 characters.";
    if (name.length < 2 || name.length > 40) { nameInput.focus(); return; }
    if (message.length < 5 || message.length > 140) { messageInput.focus(); return; }

    entries.unshift({ id: Date.now(), name, message, createdAt: new Date().toISOString() });
    entries = entries.slice(0, 50);
    saveAndRender();
    form.reset();
    updateCounter();
    nameError.textContent = "";
    messageError.textContent = "";
  });

  /* One delegated listener handles every current and future Delete button. */
  list.addEventListener("click", event => {
    const button = event.target.closest("button[data-id]");
    if (!button || !list.contains(button)) return;
    const id = button.dataset.id;
    entries = entries.filter(entry => String(entry.id) !== id);
    saveAndRender();
  });

  clearButton.addEventListener("click", () => {
    if (!window.confirm("Clear all guestbook notes?")) return;
    entries = [];
    saveAndRender();
  });
  render();
}

function initVisits() {
  const info = document.querySelector("#visit-info");
  if (!info) return;
  let countedThisSession = false;
  try { countedThisSession = sessionStorage.getItem(KEYS.sessionCounted) === "yes"; }
  catch (error) { console.warn("Session storage unavailable:", error); }

  let visits = loadJSON(KEYS.visits, 0);
  if (!Number.isFinite(visits) || visits < 0) visits = 0;
  const previousVisit = safeGet(KEYS.lastVisit);

  if (!countedThisSession) {
    visits += 1;
    saveJSON(KEYS.visits, visits);
    safeSet(KEYS.lastVisit, new Date().toISOString());
    try { sessionStorage.setItem(KEYS.sessionCounted, "yes"); }
    catch (error) { console.warn("Could not mark session:", error); }
  }

  if (visits <= 1 || !previousVisit) {
    info.textContent = "Welcome, first-time visitor!";
  } else {
    const date = new Date(previousVisit);
    const formatted = Number.isFinite(date.getTime())
      ? date.toLocaleString("en-IN", { day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" })
      : "Date unavailable";
    info.textContent = `Visit number ${visits}. Last visit: ${formatted}.`;
  }
}

/* Initialize each feature separately. Storage helpers keep defaults usable when storage fails. */
initTheme();
initMenu();
initBackToTop();
initFilters();
renderSkills();
initFooterYear();
initContactForm();
initGuestbook();
initVisits();
