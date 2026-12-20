# Month 1 Final Project — Responsive Student Portfolio

> Final submission checklist based on `Month1_Final_Submission.pdf` (4 pages).  
> Required repository folder: `projects/month-01-portfolio/`.

## Project overview
A responsive student developer portfolio containing Home, About, Skills, Projects, Contact and Guestbook sections. It demonstrates semantic HTML, mobile-first CSS, JavaScript DOM/events, accessible controls, localStorage and sessionStorage.

**Live link:** Add your GitHub Pages URL here after deployment.  
**Repository:** https://github.com/mohammadjaid90-design/tech-fellows-90-days

## Features
- Responsive mobile navigation with `aria-expanded`, Escape-to-close and link-close behavior.
- Light/dark theme saved and restored with `localStorage`.
- Skills rendered from a JavaScript array using `createElement`, `textContent` and `append`.
- Project filter uses `data-filter` / `dataset`, saves the selection and restores it after refresh.
- Contact form custom validation, first-invalid-field focus, 300-character counter and debounced draft saving.
- Guestbook with validation, newest-first ordering, maximum 50 entries, safe text rendering, relative dates, delegated delete and clear-all confirmation.
- Visit counter uses localStorage for total visits and sessionStorage to count once per tab session.
- Back-to-top control and automatic footer year.
- Storage helpers use `try/catch`; malformed stored data falls back safely.

## Technologies
HTML5, CSS3, JavaScript (ES6+), DOM API, localStorage, sessionStorage, Git and GitHub.

## How to run
1. Download or clone this repository.
2. Open `projects/month-01-portfolio/index.html` in a browser, or open the repository in VS Code and use Live Server.
3. Open browser DevTools → Console and Application/Storage to inspect behavior.
4. Replace sample project links and generic portfolio text with your real personal details before publishing.

## Folder structure
```text
projects/
└── month-01-portfolio/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── screenshots/
    │   └── README.md
    └── README.md
learning-log/
└── month-01-reflection.md
```

## Screenshots
Add your own screenshots to `screenshots/`:
- `desktop.png` — desktop viewport
- `tablet.png` — tablet viewport
- `mobile-375.png` — 375px mobile viewport
- `dark-mode.png` — dark theme
- `lighthouse.png` — Lighthouse report screenshot

The screenshots are intentionally not fabricated. Capture them from your running project and use the filenames above.

## Concept coverage table — Days 24 and 25

| Concept | Topic | Where I used it |
|---|---|---|
| `querySelector` / `querySelectorAll` with null checks | DOM | `initTheme`, `initNavigation`, `initProjectFilter`, `initContactForm`, `initGuestbook` in `js/script.js` |
| `textContent` for user text; no `innerHTML` with user input | DOM | Skills, contact status and guestbook rendering in `js/script.js` |
| `classList` and CSS variable theme | DOM | `initTheme`; variables in `css/style.css` |
| `setAttribute` / `dataset` (`aria-*`, `data-filter`) | DOM | Theme, navigation and filter functions in `js/script.js` |
| `createElement` and append from data | DOM | `initSkills` and guestbook `render` in `js/script.js` |
| Event listeners: click, input, submit, keydown, scroll | Events | `initNavigation`, `initBackToTop`, `initContactForm`, `initGuestbook` |
| `preventDefault` and event object | Events | Contact and guestbook form submit handlers |
| Event delegation with `closest` | Events | Guestbook list click handler |
| Custom validation messages and `focus()` on first error | Forms | Contact and guestbook submit handlers |
| localStorage with JSON and key prefix | Storage | `STORAGE`, `loadJSON`, `saveJSON` and feature functions |
| sessionStorage flag | Storage | `initVisitCounter` |
| `try` / `catch` in storage helpers | Errors | `loadJSON`, `saveJSON`, `safeGet`, `safeSet`, `safeRemove` |
| State, save, render pattern | Pattern | `entries`, `saveAndRender`, `render` in `initGuestbook` |
| Date, ISO string, `toLocaleString`, `timeAgo` | Dates | Guestbook timestamps and visit message |
| `setTimeout` debounce and `clearTimeout` | Timers | Contact draft saving in `initContactForm` |
| Tests for broken storage | Robustness | Test checklist below |

## Test matrix

Fill each cell with **Pass**, **Fail** or **Fixed** after running the test in that browser. Do not mark a test Pass until you have actually tested it.

| Test | Chrome desktop | Chrome 375px | Firefox | Keyboard only |
|---|---|---|---|---|
| All sections and navigation links work | Pending | Pending | Pending | Pending |
| Theme toggle and saved theme | Pending | Pending | Pending | Pending |
| Mobile menu (open, link, Escape) | Pending | Pending | Pending | Pending |
| Project filter and saved filter | Pending | Pending | Pending | Pending |
| Contact form errors, success, draft | Pending | Pending | Pending | Pending |
| Guestbook add, delete, refresh | Pending | Pending | Pending | Pending |
| No horizontal scroll, 200% zoom | Pending | Pending | Pending | Pending |

### Problems found and fixed
- **Problem:** Malformed or blocked browser storage could stop saved features from loading. **Cause:** Storage access and JSON parsing can throw errors. **Fix:** Added guarded storage helpers with `try/catch` and fallback values.
- **Problem:** User-entered guestbook text could be interpreted as markup if inserted as HTML. **Cause:** Rendering untrusted text as HTML is unsafe. **Fix:** Create DOM nodes and assign user content through `textContent`.

## Three responsive design decisions
1. Used a mobile-first single-column layout, then expanded the project cards into a two-column CSS Grid at wider widths.
2. Used a collapsible navigation menu on narrow screens and a horizontal navigation row on desktop.
3. Used flexible widths, wrapping action/filter rows, scalable heading sizes and minimum 44px controls to reduce overflow and improve touch usability.

## Accessibility and usability checks
- Semantic landmarks, one main `h1`, descriptive section headings and a skip link.
- Every form input has a visible label and separate error/status text.
- Visible keyboard focus, button state attributes and live status announcements.
- Guestbook text is inserted using `textContent`.
- Reduced-motion preference is respected in CSS.
- Run W3C HTML validation and Lighthouse Accessibility; add your actual result screenshots and scores here.

## Known limitations and next improvements
The contact form is a frontend demonstration and does not send messages to an email service. Guestbook and preferences are saved only in the current browser, not shared with other visitors. The project cards currently contain placeholder GitHub links. Next, I would connect the contact form to a secure backend, add real project URLs and screenshots, and test the finished deployment across more browsers and devices.

## Project reflection
During this month I learned how to build a complete portfolio by combining HTML, CSS and JavaScript. I started with the page structure and semantic sections, then used CSS to create a consistent visual style and make the layout responsive. JavaScript helped me add useful interactions such as the theme switcher, mobile navigation, project filters, form validation and guestbook. I also learned that saving information in the browser needs careful error handling. The localStorage and sessionStorage features helped me understand how data can remain available after a refresh and how a session flag works. One challenge was making sure that saved data does not break the page when it is missing or malformed. I fixed this by using try/catch blocks and fallback values. Another challenge was displaying visitor messages safely, so I used textContent instead of inserting user text as HTML. I also practised using GitHub with meaningful commit messages and keeping my files organised. In the next stage, I want to replace the sample project links with my real work, deploy the portfolio using GitHub Pages, improve the visual design and test accessibility more carefully. This project has improved my confidence in frontend development and given me a useful starting point for future projects.

## Deployment — GitHub Pages
1. Push the repository to GitHub.
2. Open repository **Settings → Pages**.
3. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. Wait for the published URL and test it in an incognito window and on your phone.
5. Add the live URL above and to your GitHub profile. Keep asset paths relative.

## 3-minute demo plan
1. **30 seconds:** Introduce yourself and explain what the portfolio is for.
2. **60 seconds:** Show desktop and mobile-width views, navigation and dark mode.
3. **60 seconds:** Demonstrate one JavaScript feature and explain its code in simple words.
4. **30 seconds:** Mention one challenge, one bug fixed and one future improvement.

## Final submission checklist
- [ ] Public repository link; live link if deployed; incognito test completed.
- [ ] Personalised content in all five required sections and at least four projects with working links.
- [ ] W3C validator result: zero errors.
- [ ] Test at 320, 375, 768, 1024 and 1440px and at 200% zoom; verify no horizontal scrollbar.
- [ ] Keyboard-only test, contrast check and Lighthouse Accessibility score of 90 or more.
- [ ] Add desktop, tablet, mobile, dark-mode and Lighthouse screenshots.
- [ ] Complete the test matrix with actual results.
- [ ] Keep at least 25 meaningful project commits in Git history.
- [ ] Practise and present the 3-minute demo.
