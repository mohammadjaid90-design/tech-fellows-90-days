# Day 26 Mini Project — Product Explorer

A responsive product catalog built with HTML, CSS and asynchronous JavaScript. It loads product data from the DummyJSON API.

## Folder and files

```text
js-practice/
└── day-26-product-explorer/
    ├── index.html
    ├── style.css
    ├── script.js
    └── README.md
```

## Features

- Loads products from `https://dummyjson.com/products?limit=12&skip=0`.
- Handles loading, success, empty and error states.
- Reusable `fetchJSON()` helper distinguishes network errors from HTTP errors.
- Search with a 400 ms debounce, `encodeURIComponent()` and request-counter protection.
- Pagination with `limit` and `skip`; loaded cards remain visible if Load more fails.
- Sorts loaded products by price (low/high) and rating.
- Saves favourite product IDs in `localStorage` using `explorer.favourites`.
- Product details dialog fetches `/products/{id}` and shows description, price, stock, tags and up to three images.
- Uses `createElement()` and `textContent` for API content; API data is never inserted with `innerHTML`.
- Keyboard-friendly buttons, labels, visible focus, dialog Escape support and status announcements.

## Run the project

1. Open this folder in VS Code.
2. Start `index.html` with Live Server, or open it in a modern browser.
3. Keep DevTools open. Use Console to check messages and Network → Fetch/XHR to inspect requests.

An internet connection is required because products come from DummyJSON.

## Break-it tests

Use these tests and take your own screenshots for submission.

### 1. HTTP 404 test

Temporarily change the initial products URL in `script.js` from `/products` to `/prodcts`.

Expected: the error state displays a friendly server error with a Retry button. Restore the correct URL afterwards.

### 2. Offline network test

Open DevTools → Network → Offline, then reload the page.

Expected: a friendly network error appears. Turn Offline off and press Retry; products should load.

### 3. Loading state test

Temporarily add `&delay=3000` to the products request URL.

Expected: the Loading products state remains visible while the delayed response is pending.

### 4. Product details error test

Temporarily use product ID `99999` in the details request:

```js
const product = await fetchJSON(`${API}/products/99999`);
```

Expected: the dialog displays a friendly error message. Restore the normal `productId` URL afterwards.

### 5. Search tests

- Search `phone`: matching products should appear.
- Search `zzzz`: the empty state should show `No products found for "zzzz".`
- Type `p`, `ph`, `pho`, `phon`, `phone` quickly: the search should wait for the 400 ms pause and stale responses must not replace the latest results.

### 6. Load more test

Press Load more until all available products are loaded.

Expected: cards are appended, the button is disabled while loading, the summary uses the API total, and the button hides when everything is loaded.

### 7. Favourites test

Favourite three products, refresh the page, and turn on Favourites only.

Expected: the three saved favourites remain available after refresh.

### 8. Keyboard test

Use Tab, Enter and Space to operate search, sort, favourite, Details and Close. Use Escape to close the dialog.

## Screenshots to submit

Capture these four states from your own browser:

1. Success state — product cards visible.
2. Loading state — loading message visible (use the delay test).
3. Error state — friendly error and Retry button (use Offline or the wrong URL).
4. Empty state — search for `zzzz`.

## Suggested meaningful commits

1. `Add Product Explorer HTML structure`
2. `Add responsive product catalog styling`
3. `Add fetchJSON and four screen states`
4. `Add debounced search and product pagination`
5. `Add sorting favourites and details dialog`

## Notes

- The API is a practice API. Network access is required.
- Favourites are stored in this browser's localStorage.
- Screenshots must be captured after running the project; they are not fabricated or included as test evidence.
