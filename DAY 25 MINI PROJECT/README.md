# Day 25 Mini Project — Portfolio Interactivity, Part 2

**Source:** `Day25_Mini_Project.pdf` (4 pages)  
**Required submission path:** `projects/month-01-portfolio/`

## Important project instruction

The PDF page 1 says to open the portfolio from Day 24 and continue it. Do not start a new portfolio and do not remove Day 24 features. This project includes the Day 24 portfolio features plus the Day 25 storage, draft, guestbook, and visit-counter requirements in one runnable implementation.

## Files

- `index.html` — portfolio page, contact draft controls, guestbook and visit info.
- `css/style.css` — responsive styling for desktop and small screens.
- `js/script.js` — Day 24 interactions and Day 25 storage features.

## Run

Open `index.html` in a browser. For best testing, use a local development server (for example VS Code Live Server). Open DevTools → Console and Application → Local Storage / Session Storage.

## Day 25 PDF requirements implemented

1. `loadJSON(key, fallback)` and `saveJSON(key, value)` use `try/catch`; all persistent keys are in `KEYS` and start with `portfolio.`.
2. Theme saves `light` or `dark`, restores on load, falls back to system preference, and synchronizes button text and `aria-pressed`.
3. Project filter saves/restores `portfolio.filter`; unknown values fall back to `all` and button ARIA states are restored.
4. Contact draft saves `{ name, email, message }` after a 300ms debounce; restores on load; shows “Draft saved” for 2 seconds; successful submit removes it; Clear draft empties fields and removes storage.
5. Guestbook state is an array of `{ id, name, message, createdAt }`, with ISO timestamps and safe validation of loaded entries.
6. Guestbook validation: trimmed name 2–40 chars; message 5–140 chars; separate errors and focus on first invalid input; newest entry first; max 50 entries using `slice`; live character counter.
7. Guestbook render rebuilds list using DOM methods and `textContent`; displays count, empty-state text, relative time, full `en-IN` date in `title`, and Delete button.
8. Delete uses one delegated click listener on the list; Clear all notes asks for confirmation; changes save then render.
9. Visits counted once per browser session using `sessionStorage`; total and previous visit ISO date use `localStorage`; footer displays visit number and last visit or welcome text.
10. Storage reads and writes are wrapped with fallbacks so the UI still works if storage is blocked or data is malformed.
11. User content is rendered with `textContent`; no user input is inserted with `innerHTML`; no secrets are stored.

## Day 25 test checklist (from PDF page 3)

- [ ] Switch to dark, refresh; theme persists. Remove `portfolio.theme`, refresh; system preference is used.
- [ ] Choose JavaScript filter, refresh; same filter and `aria-pressed` state return.
- [ ] Type in contact form, wait at least 300ms, refresh; draft fields restore and “Draft saved” status clears after 2 seconds.
- [ ] Submit valid contact details; refresh; saved draft is gone.
- [ ] Add 3 guestbook notes; newest appears first, count is 3, relative times show, hover time for full date.
- [ ] Add `<b>hi</b>` in a guestbook message; it appears as plain text.
- [ ] Delete the middle note, refresh; it remains deleted.
- [ ] Add 52 entries through the UI or console; only the newest 50 remain.
- [ ] Set `portfolio.guestbook` to `{oops`, refresh; no crash and empty guestbook appears.
- [ ] Reload twice in the same tab; count only once in that session. Open a new tab/session to count another visit.
- [ ] Corrupt each storage key in DevTools (broken JSON, wrong type, or remove it); page must still load without uncaught errors.
- [ ] Check layout at 320px width and confirm all Day 24 features still work.

## Suggested console test for the 50-entry limit

Run after the page has loaded:
```js
for (let i = 0; i < 52; i++) {
  document.querySelector("#guest-name").value = `Guest ${i}`;
  document.querySelector("#guest-message").value = `This is test note number ${i}`;
  document.querySelector("#guest-form").requestSubmit();
}
```
The guestbook should retain only 50 notes.

## Submission screenshots

The PDF page 3 asks for screenshots of the Application tab (showing the storage keys) and the guestbook. Capture your own actual screenshots after testing:
- `application-storage-keys.png`
- `guestbook.png`

Do not submit example images in place of your own browser screenshots.

## GitHub commits

The PDF asks for at least 5 meaningful commits. Suggested sequence:
1. `Add loadJSON and saveJSON helpers`
2. `Persist theme and project filter`
3. `Add contact draft with debounce`
4. `Add guestbook with state and render`
5. `Add visit counter and storage fallbacks`
6. `Document Day 25 tests and submission steps`
