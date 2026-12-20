"use strict";

const STORAGE = {
  theme: "portfolio.theme",
  filter: "portfolio.filter",
  draft: "portfolio.contactDraft",
  guestbook: "portfolio.guestbook",
  visits: "portfolio.visits",
  lastVisit: "portfolio.lastVisit",
  sessionVisit: "portfolio.sessionVisitCounted"
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    console.warn(`Unable to read ${key}; using fallback.`, error);
    return fallback;
  }
}
function saveJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch (error) { console.warn(`Unable to save ${key}.`, error); return false; }
}
function safeGet(key) {
  try { return localStorage.getItem(key); }
  catch (error) { console.warn("Local storage unavailable.", error); return null; }
}
function safeSet(key, value) {
  try { localStorage.setItem(key, value); return true; }
  catch (error) { console.warn("Local storage unavailable.", error); return false; }
}
function safeRemove(key) {
  try { localStorage.removeItem(key); }
  catch (error) { console.warn("Local storage unavailable.", error); }
}

function initTheme() {
  const button = document.querySelector("#theme-toggle");
  if (!button) return;
  const saved = loadJSON(STORAGE.theme, null);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = saved === "dark" || saved === "light" ? saved : (prefersDark ? "dark" : "light");
  function apply(theme) {
    const dark = theme === "dark";
    document.documentElement.classList.toggle("dark", dark);
    button.textContent = dark ? "Light mode" : "Dark mode";
    button.setAttribute("aria-pressed", String(dark));
  }
  apply(initial);
  button.addEventListener("click", () => {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    apply(next);
    saveJSON(STORAGE.theme, next);
  });
}
function initNavigation() {
  const toggle = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#site-nav");
  if (!toggle || !nav) return;
  const close = () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); };
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", close));
  document.addEventListener("keydown", event => { if (event.key === "Escape") close(); });
  window.addEventListener("resize", () => { if (window.innerWidth >= 700) close(); });
}
function initBackToTop() {
  const button = document.querySelector("#back-top");
  if (!button) return;
  const update = () => button.classList.toggle("visible", window.scrollY > 350);
  window.addEventListener("scroll", update, { passive: true });
  update();
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}
function initSkills() {
  const list = document.querySelector("#skills-list");
  if (!list) return;
  ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Flexbox", "CSS Grid", "DOM", "Git", "GitHub", "Accessibility"].forEach(skill => {
    const item = document.createElement("li");
    item.className = "skill";
    item.textContent = skill;
    list.append(item);
  });
}
function initProjectFilter() {
  const buttons = [...document.querySelectorAll(".filter-button")];
  const cards = [...document.querySelectorAll(".project-card")];
  const status = document.querySelector("#filter-status");
  if (!buttons.length || !cards.length) return;
  const saved = loadJSON(STORAGE.filter, "all");
  const initial = buttons.some(button => button.dataset.filter === saved) ? saved : "all";
  function apply(filter) {
    let shown = 0;
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === filter)));
    cards.forEach(card => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !match);
      if (match) shown++;
    });
    if (status) status.textContent = `${shown} project(s) shown.`;
  }
  apply(initial);
  buttons.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    apply(filter);
    saveJSON(STORAGE.filter, filter);
  }));
}
function initContactForm() {
  const form = document.querySelector("#contact-form");
  const name = document.querySelector("#contact-name");
  const email = document.querySelector("#contact-email");
  const message = document.querySelector("#contact-message");
  const nameError = document.querySelector("#contact-name-error");
  const emailError = document.querySelector("#contact-email-error");
  const messageError = document.querySelector("#contact-message-error");
  const counter = document.querySelector("#contact-counter");
  const draftStatus = document.querySelector("#draft-status");
  const status = document.querySelector("#contact-status");
  const clear = document.querySelector("#clear-draft");
  if (!form || !name || !email || !message || !nameError || !emailError || !messageError || !counter || !draftStatus || !clear) return;

  const draft = loadJSON(STORAGE.draft, null);
  if (draft && typeof draft === "object" && !Array.isArray(draft)) {
    name.value = typeof draft.name === "string" ? draft.name : "";
    email.value = typeof draft.email === "string" ? draft.email : "";
    message.value = typeof draft.message === "string" ? draft.message : "";
  }
  let debounceId = null;
  let statusId = null;
  function updateCounter() {
    counter.textContent = `${message.value.length} / 300`;
    counter.classList.toggle("warning", 300 - message.value.length <= 20);
  }
  function saveDraft() {
    saveJSON(STORAGE.draft, { name: name.value, email: email.value, message: message.value });
    draftStatus.textContent = "Draft saved";
    if (statusId !== null) clearTimeout(statusId);
    statusId = setTimeout(() => { draftStatus.textContent = ""; }, 2000);
  }
  function scheduleSave() {
    if (debounceId !== null) clearTimeout(debounceId);
    debounceId = setTimeout(saveDraft, 300);
  }
  [name, email, message].forEach(input => input.addEventListener("input", () => { updateCounter(); scheduleSave(); }));
  updateCounter();
  clear.addEventListener("click", () => {
    if (debounceId !== null) clearTimeout(debounceId);
    form.reset(); safeRemove(STORAGE.draft);
    nameError.textContent = ""; emailError.textContent = ""; messageError.textContent = "";
    draftStatus.textContent = "Draft cleared"; updateCounter();
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const cleanName = name.value.trim();
    const cleanEmail = email.value.trim();
    const cleanMessage = message.value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
    nameError.textContent = cleanName ? "" : "Please enter your name.";
    emailError.textContent = emailValid ? "" : "Please enter a valid email address.";
    messageError.textContent = cleanMessage.length >= 10 ? "" : "Message must contain at least 10 characters.";
    if (!cleanName) { name.focus(); return; }
    if (!emailValid) { email.focus(); return; }
    if (cleanMessage.length < 10) { message.focus(); return; }
    if (debounceId !== null) clearTimeout(debounceId);
    safeRemove(STORAGE.draft);
    form.reset(); updateCounter(); draftStatus.textContent = "";
    if (status) status.textContent = `Thank you, ${cleanName}. Demo form submitted successfully (no email was sent).`;
  });
}
function timeAgo(iso) {
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime())) return "Date unavailable";
  const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} minute(s) ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hour(s) ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)} day(s) ago`;
  return `${Math.floor(seconds / 604800)} week(s) ago`;
}
function initGuestbook() {
  const form = document.querySelector("#guest-form");
  const name = document.querySelector("#guest-name");
  const message = document.querySelector("#guest-message");
  const nameError = document.querySelector("#guest-name-error");
  const messageError = document.querySelector("#guest-message-error");
  const counter = document.querySelector("#guest-counter");
  const list = document.querySelector("#guest-list");
  const count = document.querySelector("#guest-count");
  const clear = document.querySelector("#clear-guestbook");
  if (!form || !name || !message || !nameError || !messageError || !counter || !list || !count || !clear) return;

  const raw = loadJSON(STORAGE.guestbook, []);
  let entries = Array.isArray(raw) ? raw.filter(item => item && typeof item === "object" &&
    (typeof item.id === "number" || typeof item.id === "string") &&
    typeof item.name === "string" && typeof item.message === "string" && typeof item.createdAt === "string") : [];

  function render() {
    list.replaceChildren();
    count.textContent = `${entries.length} ${entries.length === 1 ? "note" : "notes"}`;
    if (entries.length === 0) {
      const empty = document.createElement("li");
      empty.textContent = "No notes yet. Be the first to leave a message.";
      list.append(empty);
      return;
    }
    entries.forEach(entry => {
      const item = document.createElement("li");
      item.className = "guest-entry";
      const body = document.createElement("div");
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
      body.append(author, note, time);
      const remove = document.createElement("button");
      remove.type = "button"; remove.className = "delete-note"; remove.textContent = "Delete";
      remove.dataset.id = String(entry.id);
      remove.setAttribute("aria-label", `Delete note by ${entry.name}`);
      item.append(body, remove); list.append(item);
    });
  }
  function saveAndRender() { saveJSON(STORAGE.guestbook, entries); render(); }
  function updateCounter() {
    counter.textContent = `${message.value.length} / 140`;
    counter.classList.toggle("warning", 140 - message.value.length <= 15);
  }
  updateCounter();
  message.addEventListener("input", updateCounter);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const cleanName = name.value.trim();
    const cleanMessage = message.value.trim();
    nameError.textContent = cleanName.length >= 2 && cleanName.length <= 40 ? "" : "Name must be 2 to 40 characters.";
    messageError.textContent = cleanMessage.length >= 5 && cleanMessage.length <= 140 ? "" : "Note must be 5 to 140 characters.";
    if (cleanName.length < 2 || cleanName.length > 40) { name.focus(); return; }
    if (cleanMessage.length < 5 || cleanMessage.length > 140) { message.focus(); return; }
    entries.unshift({ id: Date.now(), name: cleanName, message: cleanMessage, createdAt: new Date().toISOString() });
    entries = entries.slice(0, 50);
    saveAndRender(); form.reset(); updateCounter(); nameError.textContent = ""; messageError.textContent = "";
  });
  list.addEventListener("click", event => {
    const button = event.target.closest("button[data-id]");
    if (!button || !list.contains(button)) return;
    entries = entries.filter(entry => String(entry.id) !== button.dataset.id);
    saveAndRender();
  });
  clear.addEventListener("click", () => {
    if (!window.confirm("Are you sure you want to clear all guestbook notes?")) return;
    entries = []; saveAndRender();
  });
  render();
}
function initVisitCounter() {
  const output = document.querySelector("#visit-message");
  if (!output) return;
  let counted = false;
  try { counted = sessionStorage.getItem(STORAGE.sessionVisit) === "yes"; }
  catch (error) { console.warn("Session storage unavailable.", error); }
  let visits = loadJSON(STORAGE.visits, 0);
  if (!Number.isInteger(visits) || visits < 0) visits = 0;
  const previous = safeGet(STORAGE.lastVisit);
  if (!counted) {
    visits += 1;
    saveJSON(STORAGE.visits, visits);
    safeSet(STORAGE.lastVisit, new Date().toISOString());
    try { sessionStorage.setItem(STORAGE.sessionVisit, "yes"); }
    catch (error) { console.warn("Unable to save session flag.", error); }
  }
  if (visits <= 1 || !previous) output.textContent = "Welcome, first-time visitor!";
  else {
    const date = new Date(previous);
    const readable = Number.isFinite(date.getTime()) ? date.toLocaleString("en-IN") : "date unavailable";
    output.textContent = `Visit number ${visits}. Previous visit: ${readable}.`;
  }
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());
initTheme();
initNavigation();
initBackToTop();
initSkills();
initProjectFilter();
initContactForm();
initGuestbook();
initVisitCounter();
