// ============================================
// DAY 26 MINI PROJECT: PRODUCT EXPLORER
// API: DummyJSON
// ============================================

"use strict";

const API = "https://dummyjson.com";
const PAGE_SIZE = 12;
const FAVOURITES_KEY = "explorer.favourites";

// DOM elements
const main = document.querySelector("#main");
const searchInput = document.querySelector("#search");
const sortSelect = document.querySelector("#sort");
const favouriteToggle = document.querySelector("#fav-toggle");
const retryButton = document.querySelector("#retry");
const errorMessage = document.querySelector("#error-message");
const emptyMessage = document.querySelector("#empty-message");
const clearSearchButton = document.querySelector("#clear-search");
const summary = document.querySelector("#summary");
const grid = document.querySelector("#grid");
const loadMoreButton = document.querySelector("#load-more");
const loadMoreError = document.querySelector("#load-more-error");

const detailsDialog = document.querySelector("#details");
const dialogTitle = document.querySelector("#dialog-title");
const dialogStatus = document.querySelector("#dialog-status");
const dialogContent = document.querySelector("#dialog-content");

// App state
let products = [];
let total = 0;
let skip = 0;
let query = "";
let sortMode = "default";
let favouritesOnly = false;
let favourites = loadJSON(FAVOURITES_KEY, []);
let searchTimer = null;
let searchRequestId = 0;
let activeRequestId = 0;
let isLoading = false;
let isLoadingMore = false;

// --------------------------------------------
// localStorage helpers (Day 25-style helpers)
// --------------------------------------------

function loadJSON(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved === null ? fallback : JSON.parse(saved);
  } catch (error) {
    console.warn("Could not read saved data:", error.message);
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Could not save data:", error.message);
  }
}

// --------------------------------------------
// Fetch helper: network errors vs HTTP errors
// --------------------------------------------

async function fetchJSON(url, options = {}) {
  let response;

  try {
    response = await fetch(url, options);
  } catch (error) {
    throw new Error("Network error. Check your connection and try again.");
  }

  if (!response.ok) {
    throw new Error(
      `Server error: ${response.status} ${response.statusText || "Request failed"}`
    );
  }

  try {
    return await response.json();
  } catch (error) {
    throw new Error("The server returned data that could not be read.");
  }
}

// --------------------------------------------
// Four screen states: only one is visible
// --------------------------------------------

function showState(name) {
  const states = ["loading", "error", "empty", "success"];

  states.forEach((stateName) => {
    const element = document.querySelector(`[data-state="${stateName}"]`);
    element.hidden = stateName !== name;
  });

  main.setAttribute("aria-busy", String(name === "loading"));
}

function setMainControlsDisabled(disabled) {
  searchInput.disabled = disabled;
  sortSelect.disabled = disabled;
  favouriteToggle.disabled = disabled;
  retryButton.disabled = disabled;
}

// --------------------------------------------
// Formatting and product card creation
// --------------------------------------------

function formatPrice(price) {
  return Number(price).toLocaleString("en-US", {
    style: "currency",
    currency: "USD"
  });
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image-wrap";

  const image = document.createElement("img");
  image.className = "product-image";
  image.src = product.thumbnail;
  image.alt = product.title;
  image.loading = "lazy";
  imageWrap.appendChild(image);

  if (Number(product.discountPercentage) > 0) {
    const badge = document.createElement("span");
    badge.className = "discount-badge";
    badge.textContent = `-${Math.round(product.discountPercentage)}%`;
    imageWrap.appendChild(badge);
  }

  const body = document.createElement("div");
  body.className = "card-body";

  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.category || "Uncategorized";

  const title = document.createElement("h3");
  title.className = "product-title";
  title.textContent = product.title;

  const meta = document.createElement("div");
  meta.className = "card-meta";

  const price = document.createElement("span");
  price.className = "product-price";
  price.textContent = formatPrice(product.price);

  const rating = document.createElement("span");
  rating.className = "product-rating";
  rating.textContent = `★ ${Number(product.rating).toFixed(1)}`;

  meta.append(price, rating);

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const favouriteButton = document.createElement("button");
  favouriteButton.type = "button";
  favouriteButton.className = "button button-secondary favourite-button";
  const isFavourite = favourites.includes(product.id);
  favouriteButton.setAttribute("aria-pressed", String(isFavourite));
  favouriteButton.textContent = isFavourite ? "♥ Saved" : "♡ Favourite";
  favouriteButton.addEventListener("click", () => {
    toggleFavourite(product.id);
  });

  const detailsButton = document.createElement("button");
  detailsButton.type = "button";
  detailsButton.className = "button button-primary";
  detailsButton.textContent = "Details";
  detailsButton.addEventListener("click", () => {
    openProductDetails(product.id);
  });

  actions.append(favouriteButton, detailsButton);
  body.append(category, title, meta, actions);
  card.append(imageWrap, body);

  return card;
}

// --------------------------------------------
// Sorting, favourites and rendering
// --------------------------------------------

function getVisibleProducts() {
  let visible = favouritesOnly
    ? products.filter((product) => favourites.includes(product.id))
    : [...products];

  if (sortMode === "price-asc") {
    visible.sort((a, b) => a.price - b.price);
  } else if (sortMode === "price-desc") {
    visible.sort((a, b) => b.price - a.price);
  } else if (sortMode === "rating-desc") {
    visible.sort((a, b) => b.rating - a.rating);
  }

  return visible;
}

function render() {
  const visibleProducts = getVisibleProducts();
  grid.textContent = "";

  visibleProducts.forEach((product) => {
    grid.appendChild(createProductCard(product));
  });

  const noun = total === 1 ? "product" : "products";
  summary.textContent = `Showing ${products.length} of ${total} ${noun}`;

  favouriteToggle.textContent = `♥ Favourites only (${favourites.length})`;
  favouriteToggle.setAttribute("aria-pressed", String(favouritesOnly));

  const hasMore = !query && skip < total;
  loadMoreButton.hidden = !hasMore;
  loadMoreButton.disabled = isLoadingMore;
}

function toggleFavourite(productId) {
  if (favourites.includes(productId)) {
    favourites = favourites.filter((id) => id !== productId);
  } else {
    favourites = [...favourites, productId];
  }

  saveJSON(FAVOURITES_KEY, favourites);

  if (favouritesOnly && getVisibleProducts().length === 0) {
    showState("empty");
    emptyMessage.textContent = "No favourite products saved yet.";
  } else {
    showState("success");
    render();
  }
}

favouriteToggle.addEventListener("click", () => {
  favouritesOnly = !favouritesOnly;
  showState("success");

  if (favouritesOnly && getVisibleProducts().length === 0) {
    showState("empty");
    emptyMessage.textContent = "No favourite products saved yet.";
  } else {
    render();
  }
});

// --------------------------------------------
// Load first page / search results
// --------------------------------------------

async function loadProducts(searchTerm = "") {
  const requestId = ++activeRequestId;
  query = searchTerm;
  isLoading = true;

  showState("loading");
  setMainControlsDisabled(true);
  errorMessage.textContent = "";
  loadMoreError.hidden = true;

  try {
    let url;

    if (searchTerm) {
      url = `${API}/products/search?q=${encodeURIComponent(searchTerm)}&limit=${PAGE_SIZE}`;
    } else {
      url = `${API}/products?limit=${PAGE_SIZE}&skip=0`;
    }

    const data = await fetchJSON(url);

    // Ignore a response if a newer search/load has started.
    if (requestId !== activeRequestId) return;

    products = Array.isArray(data.products) ? data.products : [];
    total = Number(data.total) || 0;
    skip = products.length;

    if (products.length === 0) {
      showState("empty");
      emptyMessage.textContent = searchTerm
        ? `No products found for "${searchTerm}".`
        : "No products are available right now.";
      return;
    }

    showState("success");
    render();
  } catch (error) {
    if (requestId !== activeRequestId) return;

    errorMessage.textContent = error.message;
    showState("error");
  } finally {
    if (requestId === activeRequestId) {
      isLoading = false;
      setMainControlsDisabled(false);
      renderLoadMoreState();
    }
  }
}

function renderLoadMoreState() {
  if (!isLoadingMore) {
    loadMoreButton.disabled = false;
  }
  if (!query && skip < total) {
    loadMoreButton.hidden = false;
  } else {
    loadMoreButton.hidden = true;
  }
}

// --------------------------------------------
// Debounced search and stale response protection
// --------------------------------------------

searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);

  // Increment immediately so an in-flight older search cannot update the page.
  searchRequestId += 1;
  const thisSearchId = searchRequestId;

  searchTimer = setTimeout(() => {
    if (thisSearchId !== searchRequestId) return;
    const value = searchInput.value.trim();
    loadProducts(value);
  }, 400);
});

// --------------------------------------------
// Load more: pagination with skip
// --------------------------------------------

async function loadMoreProducts() {
  if (isLoadingMore || isLoading || query || skip >= total) return;

  isLoadingMore = true;
  loadMoreButton.disabled = true;
  loadMoreError.hidden = true;

  const oldProducts = [...products];
  const oldSkip = skip;

  try {
    const url = `${API}/products?limit=${PAGE_SIZE}&skip=${skip}`;
    const data = await fetchJSON(url);

    products = [...products, ...data.products];
    total = Number(data.total) || total;
    skip = Number(data.skip) + data.products.length;

    showState("success");
    render();
  } catch (error) {
    // Preserve already-loaded cards if the next page fails.
    products = oldProducts;
    skip = oldSkip;
    loadMoreError.textContent = `Could not load more products: ${error.message}`;
    loadMoreError.hidden = false;
    showState("success");
    render();
  } finally {
    isLoadingMore = false;
    renderLoadMoreState();
  }
}

loadMoreButton.addEventListener("click", loadMoreProducts);

// --------------------------------------------
// Sorting
// --------------------------------------------

sortSelect.addEventListener("change", () => {
  sortMode = sortSelect.value;
  if (products.length > 0) {
    showState("success");
    render();
  }
});

// --------------------------------------------
// Retry and clear search
// --------------------------------------------

retryButton.addEventListener("click", () => {
  loadProducts(searchInput.value.trim());
});

clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  clearTimeout(searchTimer);
  searchRequestId += 1;
  favouritesOnly = false;
  loadProducts("");
});

// --------------------------------------------
// Product details dialog
// --------------------------------------------

function addDetailText(parent, label, value) {
  const paragraph = document.createElement("p");
  const strong = document.createElement("strong");
  strong.textContent = `${label}: `;
  paragraph.append(strong, document.createTextNode(String(value)));
  parent.appendChild(paragraph);
}

async function openProductDetails(productId) {
  dialogTitle.textContent = "Product details";
  dialogStatus.hidden = false;
  dialogStatus.textContent = "Loading product details...";
  dialogContent.textContent = "";

  if (!detailsDialog.open) {
    detailsDialog.showModal();
  }

  try {
    const product = await fetchJSON(`${API}/products/${productId}`);

    dialogTitle.textContent = product.title;
    dialogStatus.hidden = true;

    const content = document.createElement("div");
    content.className = "dialog-content";

    const description = document.createElement("p");
    description.textContent = product.description || "No description available.";

    const facts = document.createElement("div");
    facts.className = "dialog-facts";

    addDetailText(facts, "Price", formatPrice(product.price));
    addDetailText(facts, "Stock", product.stock);
    addDetailText(facts, "Category", product.category);
    addDetailText(facts, "Rating", product.rating);

    const tags = document.createElement("p");
    tags.textContent = `Tags: ${(product.tags || []).join(", ") || "None"}`;

    const images = document.createElement("div");
    images.className = "dialog-images";

    (product.images || []).slice(0, 3).forEach((imageUrl, index) => {
      const image = document.createElement("img");
      image.src = imageUrl;
      image.alt = `${product.title} image ${index + 1}`;
      image.loading = "lazy";
      images.appendChild(image);
    });

    content.append(description, facts, tags, images);
    dialogContent.appendChild(content);
  } catch (error) {
    dialogStatus.hidden = false;
    dialogStatus.textContent = `Could not load product details: ${error.message}`;
  }
}

function closeDetailsDialog() {
  if (detailsDialog.open) {
    detailsDialog.close();
  }
}

document.querySelector("#dialog-close").addEventListener("click", closeDetailsDialog);
document.querySelector("#dialog-close-bottom").addEventListener("click", closeDetailsDialog);

// Escape closes the native dialog automatically.

// --------------------------------------------
// Initial page load
// --------------------------------------------

loadProducts("");
