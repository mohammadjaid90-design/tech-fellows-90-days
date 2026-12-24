
// ========================================
// DAY 26: ASYNCHRONOUS JAVASCRIPT AND FETCH
// ========================================

const BASE = "https://jsonplaceholder.typicode.com";
const PRODUCT_API = "https://dummyjson.com";

// ========================================
// TASK 1: ORDER OF OUTPUT
// ========================================

console.log("TASK 1 (a)");

console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("D");

// Output: A, D, B

console.log("TASK 1 (b)");

console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");

// Output: A, D, C, B

console.log("TASK 1 (c)");

console.log(1);
setTimeout(() => console.log(2), 1000);
console.log(3);

// Output: 1, 3, 2


// ========================================
// TASK 2: CALLBACKS TO ASYNC/AWAIT
// ========================================

// Promise wait function
function wait(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

// A. Nested callbacks
function callbackSteps() {
    console.log("TASK 2: CALLBACKS");

    setTimeout(() => {
        console.log("Step 1");

        setTimeout(() => {
            console.log("Step 2");

            setTimeout(() => {
                console.log("Step 3");
            }, 1000);

        }, 1000);

    }, 1000);
}

// B. Promise chain
function promiseSteps() {
    console.log("TASK 2: PROMISE CHAIN");

    wait(1000)
        .then(() => {
            console.log("Step 1");
            return wait(1000);
        })
        .then(() => {
            console.log("Step 2");
            return wait(1000);
        })
        .then(() => {
            console.log("Step 3");
        })
        .catch((error) => console.error(error));
}

// C. Async/Await
async function asyncSteps() {
    console.log("TASK 2: ASYNC/AWAIT");

    await wait(1000);
    console.log("Step 1");

    await wait(1000);
    console.log("Step 2");

    await wait(1000);
    console.log("Step 3");
}

// Run separately when required.
// callbackSteps();
// promiseSteps();
// asyncSteps();


// ========================================
// TASK 3: CREATE AND USE PROMISES
// ========================================

function checkAge(age) {
    return new Promise((resolve, reject) => {

        if (age >= 18) {
            resolve("Allowed");
        } else {
            reject(new Error("Too young"));
        }

    });
}

// Using then, catch and finally

console.log("TASK 3: PROMISES");

checkAge(20)
    .then((message) => console.log("Age 20:", message))
    .catch((error) => console.log(error.message))
    .finally(() => console.log("Age 20 check finished"));

checkAge(15)
    .then((message) => console.log("Age 15:", message))
    .catch((error) => console.log("Age 15:", error.message))
    .finally(() => console.log("Age 15 check finished"));

// Using async/await and try/catch/finally

async function checkAgesWithAwait() {

    for (const age of [20, 15]) {

        try {
            const result = await checkAge(age);
            console.log("Async Age", age, ":", result);

        } catch (error) {
            console.log("Async Age", age, ":", error.message);

        } finally {
            console.log("Age check completed:", age);
        }
    }
}

checkAgesWithAwait();


// ========================================
// TASK 4: PARALLEL PROMISES
// ========================================

async function parallelPromises() {

    console.log("TASK 4: PARALLEL PROMISES");

    // Sequential promises

    let start = Date.now();

    await wait(1000);
    await wait(2000);
    await wait(3000);

    console.log(
        "Sequential time:",
        Date.now() - start,
        "ms"
    );

    // Parallel promises

    start = Date.now();

    await Promise.all([
        wait(1000),
        wait(2000),
        wait(3000)
    ]);

    console.log(
        "Parallel time:",
        Date.now() - start,
        "ms"
    );

    // Promise.race

    const fastest = await Promise.race([
        wait(1000).then(() => "1 second wait"),
        wait(2000).then(() => "2 second wait"),
        wait(3000).then(() => "3 second wait")
    ]);

    console.log("Fastest Promise:", fastest);

    // Promise.allSettled

    const results = await Promise.allSettled([
        wait(500).then(() => "First completed"),
        Promise.reject(new Error("Second task failed")),
        wait(800).then(() => "Third completed")
    ]);

    console.log("All Settled Results:", results);
}

// Run Task 4
parallelPromises();


// ========================================
// COMMON HELPER: FETCH JSON
// ========================================

async function fetchJSON(url, options) {

    let response;

    try {
        response = await fetch(url, options);

    } catch (error) {

        throw new Error(
            "Network error. Check your internet connection."
        );
    }

    if (!response.ok) {

        throw new Error(
            `Request failed: ${response.status} ${response.statusText}`
        );
    }

    return response.json();
}


// ========================================
// TASK 5: YOUR FIRST FETCH
// ========================================

const userList = document.querySelector("#user-list");

async function loadUsers() {

    try {

        const response = await fetch(`${BASE}/users`);

        console.log("Response Object:", response);
        console.log("Response Status:", response.status);
        console.log("Response OK:", response.ok);

        const users = await response.json();

        console.log("Users Data:", users);

        userList.textContent = "";

        users.forEach((user) => {

            const li = document.createElement("li");

            li.textContent =
                `${user.name} | ${user.email} | ${user.address.city}`;

            userList.appendChild(li);

        });

    } catch (error) {

        console.error("Users Error:", error.message);

    }
}

document.querySelector("#load-users")
    .addEventListener("click", loadUsers);


// ========================================
// TASK 6: ERRORS
// ========================================

async function testErrors() {

    const errorMessage =
        document.querySelector("#error-message");

    errorMessage.textContent = "Testing errors...";

    // 404 error

    try {

        const response = await fetch(`${BASE}/users/9999`);

        console.log("404 Status:", response.status);
        console.log("404 OK:", response.ok);

        if (!response.ok) {
            console.log("Fetch did not throw for 404.");
            console.log("HTTP error detected using response.ok");
        }

    } catch (error) {

        console.log("Unexpected error:", error.message);

    }

    // Wrong domain / network error

    try {

        await fetch(
            "https://this-domain-does-not-exist-12345.com"
        );

    } catch (error) {

        console.log("Network Error:", error.message);

    }

    // fetchJSON friendly error

    try {

        await fetchJSON(
            "https://this-domain-does-not-exist-12345.com"
        );

    } catch (error) {

        console.log("Friendly Error:", error.message);

    }

    errorMessage.textContent =
        "Error testing completed. Check the Console.";

}

document.querySelector("#test-errors")
    .addEventListener("click", testErrors);


// ========================================
// TASK 7: QUERY PARAMETERS
// ========================================

async function queryExamples() {

    const result = document.querySelector("#query-result");

    result.textContent = "Loading query examples...";

    try {

        const urls = [
            `${BASE}/posts?_limit=5`,
            `${BASE}/posts?userId=1`,
            `${BASE}/posts?_page=2&_limit=10`
        ];

        for (const url of urls) {

            const posts = await fetchJSON(url);

            console.log(
                "URL:",
                url,
                "Posts Count:",
                posts.length
            );

        }

        // DummyJSON product search

        const products = await fetchJSON(
            `${PRODUCT_API}/products/search?q=phone&limit=5`
        );

        console.log("Phone Products:");

        products.products.forEach((product) => {
            console.log(product.title);
        });

        // Using encodeURIComponent

        const searchText = "red shoes & bags";

        const safeURL =
            `${PRODUCT_API}/products/search?q=${encodeURIComponent(searchText)}`;

        console.log("Encoded URL:", safeURL);

        // Using URLSearchParams

        const params = new URLSearchParams({
            q: searchText,
            limit: 5
        });

        const finalURL =
            `${PRODUCT_API}/products/search?${params}`;

        console.log("URLSearchParams URL:", finalURL);

        result.textContent =
            "Query examples completed. Check the Console.";

    } catch (error) {

        result.textContent = error.message;

    }

}

document.querySelector("#query-button")
    .addEventListener("click", queryExamples);


// ========================================
// TASK 8: POST, PATCH AND DELETE
// ========================================

async function changePosts() {

    const result = document.querySelector("#post-result");

    result.textContent = "Processing requests...";

    try {

        // POST: Create new post

        const created = await fetchJSON(`${BASE}/posts`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title: "Hello",
                body: "My first post",
                userId: 1
            })

        });

        console.log("Created Post:", created);
        console.log("New Post ID:", created.id);

        // PATCH: Update post 1

        const patched = await fetchJSON(`${BASE}/posts/1`, {

            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title: "New title"
            })

        });

        console.log("Patched Post:", patched);

        // DELETE: Delete post 1

        const deleted = await fetch(`${BASE}/posts/1`, {
            method: "DELETE"
        });

        console.log("DELETE Status:", deleted.status);

        // Fetch post again

        const response = await fetch(`${BASE}/posts/1`);

        console.log("GET after DELETE status:", response.status);

        const originalPost = await response.json();

        console.log("Post after DELETE:", originalPost);

        result.textContent =
            "POST, PATCH and DELETE completed. Check Console.";

    } catch (error) {

        result.textContent = error.message;

    }

}

document.querySelector("#post-button")
    .addEventListener("click", changePosts);


// ========================================
// TASK 9: SCREEN STATES
// ========================================

const postState = document.querySelector("#post-state");
const postList = document.querySelector("#post-list");

const reloadBtn = document.querySelector("#reload-btn");
const retryBtn = document.querySelector("#retry-btn");

const filterInput = document.querySelector("#post-filter");

let allPosts = [];

function showPostState(message) {
    postState.textContent = message;
}

function renderPosts(posts) {

    postList.textContent = "";

    if (posts.length === 0) {

        showPostState("No posts found");
        return;
    }

    showPostState("Posts loaded successfully.");

    posts.forEach((post) => {

        const li = document.createElement("li");

        li.textContent =
            `${post.id}. ${post.title}`;

        postList.appendChild(li);

    });

}

async function loadPosts() {

    reloadBtn.disabled = true;
    retryBtn.hidden = true;

    showPostState("Loading...");

    postList.textContent = "";

    try {

        // Simulate slow server

        await wait(1500);

        // Change this URL to a wrong URL to test the error state.

        allPosts = await fetchJSON(
            `${BASE}/posts?_limit=10`
        );

        renderPosts(allPosts);

    } catch (error) {

        console.error("Post Error:", error.message);

        showPostState(
            "Could not load posts. Please try again."
        );

        retryBtn.hidden = false;

    } finally {

        reloadBtn.disabled = false;

    }

}

// Filter posts

filterInput.addEventListener("input", () => {

    const searchText =
        filterInput.value.trim().toLowerCase();

    const filteredPosts = allPosts.filter((post) => {

        return post.title.toLowerCase().includes(searchText);

    });

    renderPosts(filteredPosts);

});

// Reload and Retry buttons

reloadBtn.addEventListener("click", loadPosts);
retryBtn.addEventListener("click", loadPosts);

// Load posts when page opens

loadPosts();


// ========================================
// TASK 10: LIVE SEARCH WITH DEBOUNCE
// ========================================

const searchInput = document.querySelector("#search-input");
const searchState = document.querySelector("#search-state");
const productList = document.querySelector("#product-list");

let debounceTimer;
let latestRequest = 0;

// Debounce

searchInput.addEventListener("input", () => {

    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {

        searchProducts(searchInput.value.trim());

    }, 400);

});

// Search products

async function searchProducts(query) {

    const requestId = ++latestRequest;

    console.log("Started Request ID:", requestId);

    if (!query) {

        productList.textContent = "";
        searchState.textContent = "Type to search products.";

        return;
    }

    searchState.textContent = "Loading...";

    productList.textContent = "";

    try {

        const url =
            `${PRODUCT_API}/products/search?q=${encodeURIComponent(query)}`;

        const data = await fetchJSON(url);

        // Ignore old responses

        if (requestId !== latestRequest) {

            console.log("Ignored Old Request:", requestId);
            return;

        }

        productList.textContent = "";

        searchState.textContent =
            `${data.products.length} results found.`;

        data.products.forEach((product) => {

            const li = document.createElement("li");

            li.textContent = product.title;

            productList.appendChild(li);

        });

        console.log("Updated Page with Request:", requestId);

    } catch (error) {

        if (requestId !== latestRequest) return;

        searchState.textContent =
            "Search failed. Please try again.";

        console.error(error.message);

    }

}


// ========================================
// TASK 11: PARALLEL DATA
// ========================================

async function loadUsersAndPosts() {

    const list =
        document.querySelector("#user-post-counts");

    list.textContent = "Loading users and posts...";

    try {

        // Both requests run at the same time

        const [users, posts] = await Promise.all([

            fetchJSON(`${BASE}/users`),

            fetchJSON(`${BASE}/posts`)

        ]);

        console.log("Users:", users);
        console.log("Posts:", posts);

        list.textContent = "";

        users.forEach((user) => {

            const count = posts.filter((post) => {

                return post.userId === user.id;

            }).length;

            const li = document.createElement("li");

            li.textContent =
                `${user.name}: ${count} posts`;

            list.appendChild(li);

        });

    } catch (error) {

        list.textContent = error.message;

    }

}

document.querySelector("#parallel-button")
    .addEventListener("click", loadUsersAndPosts);


// ========================================
// TASK 12: DEBUG CHALLENGE
// ========================================

// Corrected getUser function

async function getUser(id) {

    // Fix 1: URL must be inside a template literal.
    // Fix 2: await is required for the fetch response.

    const response = await fetch(
        `${BASE}/users/${id}`
    );

    // Fix 3: Check response.ok before reading data.

    if (!response.ok) {

        throw new Error(
            `Request failed: ${response.status}`
        );

    }

    const user = await response.json();

    return user;

}

// Get one user

async function showUser() {

    try {

        // Fix 4: await the async function.

        const user = await getUser(1);

        console.log("User Name:", user.name);

    } catch (error) {

        console.error(error.message);

    }

}

// Load multiple users

async function loadAll() {

    const ids = [1, 2, 3];

    // Fix 5: Promise.all with map waits for all requests.
    // forEach does not wait for async callbacks.

    const users = await Promise.all(
        ids.map((id) => getUser(id))
    );

    console.log("Total Users:", users.length);
    console.log("All Users:", users);

}

// Load post

async function loadPost() {

    try {

        const response = await fetch(
            `${BASE}/posts/99999`
        );

        // Fix 6: Check HTTP status before using the post.

        if (!response.ok) {

            console.log("Post not found.");
            return;

        }

        const post = await response.json();

        if (post.title) {

            console.log(post.title.toUpperCase());

        }

    } catch (error) {

        console.error(error.message);

    }

}

// Correct POST request

async function createDebugPost() {

    try {

        const response = await fetch(`${BASE}/posts`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            // Fix 7: Convert object into JSON text.

            body: JSON.stringify({
                title: "Hi"
            })

        });

        const data = await response.json();

        console.log("Debug Post:", data);

    } catch (error) {

        console.error(error.message);

    }

}

// Product button

document.querySelector("#load")
    .addEventListener("click", async () => {

        try {

            const data = await fetchJSON(
                `${PRODUCT_API}/products`
            );

            console.log(
                "Total Products:",
                data.products.length
            );

        } catch (error) {

            console.error(error.message);

        }

    });

// Debug challenge button

document.querySelector("#debug-button")
    .addEventListener("click", async () => {

        const result =
            document.querySelector("#debug-result");

        result.textContent = "Running debug challenge...";

        try {

            await Promise.all([
                showUser(),
                loadAll(),
                loadPost(),
                createDebugPost()
            ]);

            result.textContent =
                "Debug challenge completed. Check Console.";

        } catch (error) {

            result.textContent = error.message;

        }

    });


// ========================================
// END OF DAY 26
// ========================================

console.log("DAY 26 JAVASCRIPT PRACTICE LOADED");
