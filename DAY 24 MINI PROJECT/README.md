# Day 24 Mini Project — Portfolio Interactivity, Part 1

**PDF source:** `Day24_Mini_Project.pdf` (4 pages)  
**Required GitHub destination:** `projects/month-01-portfolio/`

> The PDF says to continue the responsive portfolio from Days 15 and 16, not start a separate portfolio. This ZIP is a runnable reference implementation of the Day 24 additions. If you already have your Days 15/16 portfolio, keep its existing layout and merge the `js/script.js` functionality and the listed HTML/CSS additions into it.

## Files

- `index.html` — portfolio sections and accessible controls required to demonstrate Day 24.
- `css/style.css` — responsive layout and the CSS classes/variables used by the JavaScript.
- `js/script.js` — all JavaScript in one file, with small named functions.

## Run

Open `index.html` in a browser. Use F12 → Console to check for errors. Test at desktop width and at 375px mobile width. No build tools or packages are required.

## PDF requirements covered

1. **Theme toggle:** toggles `dark` on `document.documentElement`, uses CSS variables in `:root.dark`, updates button text and `aria-pressed`, and starts from `matchMedia("(prefers-color-scheme: dark)")`.
2. **Mobile menu:** below 768px, toggles `open`, keeps `aria-expanded` accurate, closes after a nav link click and on Escape. Desktop nav remains visible.
3. **Back to top:** only becomes visible after `window.scrollY > 300`; click scrolls to the top.
4. **Project filter:** reads `data-filter` and `data-category` through `dataset`, toggles `hidden`, updates all `aria-pressed` states, and displays the exact empty message.
5. **Generated skills:** 9 skills stored in an array; uses `createElement`, `append`, and `textContent`.
6. **Footer year:** uses `new Date().getFullYear()`.
7. **Contact validation:** prevents submit; trims name; checks email has `@`, a dot after it, and no spaces; requires a 10-character message; shows separate errors, clears valid errors, focuses first invalid field, then displays the success message and resets the form.
8. **Live counter:** updates on every input, displays `n / 300`, has `maxlength="300"`, and toggles `warning` when fewer than 20 characters remain.
9. **Functions and null safety:** each feature is initialized by a named function and checks selected elements before use.
10. **Code quality:** no inline `onclick`, no inline styles, no `innerHTML`, uses `textContent`, `const` by default and strict equality.
11. **Keyboard testing:** native buttons, links, inputs and form controls can be used with keyboard; Escape closes the menu.

## PDF test checklist (page 3)

- [ ] Click theme twice: dark then light; button text and `aria-pressed` update.
- [ ] At 375px, open menu; click a nav link; reopen and press Escape.
- [ ] Scroll 100px then 400px: back-to-top hidden then visible.
- [ ] Try All, HTML/CSS and JavaScript filters; verify pressed state and visible cards.
- [ ] Temporarily change a card's `data-category` to an unmatched value and verify the empty message.
- [ ] Submit empty form: three errors, focus on name, no page reload.
- [ ] Reject `asha@`, `asha@site`, and `asha site@x.com`; accept `asha@site.com`.
- [ ] Enter 285 message characters: counter shows `285 / 300` and warning style.
- [ ] Submit valid details: success message, form reset and cleared errors.
- [ ] Enter `<b>Hi</b>` as name: success text displays it as plain text, not bold.

## Submission screenshots

The PDF page 4 asks for 3 screenshots (or a short screen recording): dark mode, mobile menu, and form errors. Run the project and capture your own actual screenshots. Suggested names:
- `dark-mode.png`
- `mobile-menu.png`
- `form-errors.png`

Screenshots are not fabricated or included in this ZIP.

## GitHub submission

Push the project to `projects/month-01-portfolio/` in your repository. The PDF asks for at least 5 meaningful commits, for example:
- `Add theme toggle`
- `Add accessible mobile menu`
- `Add back to top button`
- `Add project filter with dataset`
- `Generate skills from an array`
- `Add contact form validation`
