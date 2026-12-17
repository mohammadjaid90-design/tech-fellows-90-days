
// DAY 24: THE DOM AND EVENTS

// TASK 1: Selecting Elements
{
    // Prediction: Both title selectors select the h1.
    // There will be 3 notes.

    const titleById = document.getElementById("title");
    const titleByQuery = document.querySelector("#title");

    const notes = document.querySelectorAll(".note");

    console.log("getElementById:", titleById);
    console.log("querySelector:", titleByQuery);

    console.log("Notes length:", notes.length);

    notes.forEach((note) => {
        console.log(note.textContent);
    });

    console.log(
        "Missing element:",
        document.querySelector("#does-not-exist")
    );

    // NodeList does not have map().
    try {
        notes.map((note) => note.textContent);
    } catch (error) {
        console.log("NodeList map error:", error.message);
    }
}


// TASK 2: textContent and innerHTML
{
    // Prediction: textContent displays plain text.
    // innerHTML interprets HTML tags.

    document.querySelector("#title").textContent =
        "Welcome to the DOM!";

    document.querySelector("#content-one").innerHTML =
        "This paragraph has a <strong>bold</strong> word.";

    document.querySelector("#content-two").textContent =
        "<strong>Hello</strong>";

    document.querySelector("#content-three").innerHTML =
        "<strong>Hello</strong>";

    const sampleInput = document.querySelector("#sample-input");

    console.log("Input value:", sampleInput.value);

    sampleInput.value = "JavaScript";
}


// TASK 3: Attributes and Dataset
{
    // Prediction: Image and link attributes will change.
    // Dataset values will be strings.

    const image = document.querySelector("#sample-image");

    image.src =
        "https://placehold.co/180x100/2563eb/ffffff?text=DOM+Image";

    image.alt = "Blue DOM example image";

    const link = document.querySelector("#sample-link");

    link.setAttribute("href", "https://example.com");
    link.setAttribute("target", "_blank");

    document.querySelector("#disabled-button").disabled = true;

    const userCard = document.querySelector("#user-card");

    console.log("data-id:", userCard.dataset.id);

    console.log(
        "data-user-name:",
        userCard.dataset.userName
    );
}


// TASK 4: Styles and Classes
{
    // Prediction: classList methods will add,
    // remove and toggle CSS classes.

    const paragraph =
        document.querySelector("#style-paragraph");

    paragraph.classList.add("highlight");

    paragraph.classList.add("big");

    paragraph.classList.remove("big");

    console.log(
        "Has highlight:",
        paragraph.classList.contains("highlight")
    );

    paragraph.classList.toggle("highlight");

    document.querySelector("#color-box")
        .style.backgroundColor = "lightblue";

    const themeButton =
        document.querySelector("#theme-toggle");

    themeButton.addEventListener("click", () => {

        const isDark =
            document.body.classList.toggle("dark");

        themeButton.textContent =
            isDark ? "Light Mode" : "Dark Mode";

        themeButton.setAttribute(
            "aria-pressed",
            String(isDark)
        );
    });
}


// TASK 5: Click Counter
{
    // Prediction: Every click increases count by 1.
    // At 10, the plus button becomes disabled.

    // Count is outside the handler.
    // If count were inside the handler, it would reset on every click.

    let count = 0;

    const countText = document.querySelector("#count");
    const plusButton = document.querySelector("#plus-button");
    const resetButton = document.querySelector("#reset-button");
    const message = document.querySelector("#counter-message");

    plusButton.addEventListener("click", () => {

        count++;

        countText.textContent = count;

        if (count === 10) {
            plusButton.disabled = true;

            message.textContent =
                "Maximum count reached!";
        }
    });

    resetButton.addEventListener("click", () => {

        count = 0;

        countText.textContent = count;

        plusButton.disabled = false;

        message.textContent = "";
    });
}


// TASK 6: Create and Remove Elements
{
    // Prediction: A non-empty input adds an li.
    // Delete button removes that li.

    const input = document.querySelector("#todo-input");
    const addButton = document.querySelector("#add-todo");
    const list = document.querySelector("#todo-list");
    const error = document.querySelector("#todo-error");

    function addTodo() {

        const text = input.value.trim();

        if (text === "") {

            error.textContent = "Please enter an item.";

            input.focus();

            return;
        }

        error.textContent = "";

        const li = document.createElement("li");

        li.textContent = text + " ";

        const deleteButton =
            document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.type = "button";

        deleteButton.addEventListener("click", () => {
            li.remove();
        });

        li.append(deleteButton);

        list.append(li);

        input.value = "";

        input.focus();
    }

    addButton.addEventListener("click", addTodo);
}


// TASK 7: Events and Event Object
{
    // Prediction: Click logs event details.
    // Enter adds typed text.
    // Child click bubbles to parent unless stopped.

    document.querySelector("#event-button")
        .addEventListener("click", (event) => {

            console.log("Event type:", event.type);

            console.log("Event target:", event.target);
        });

    const keyInput = document.querySelector("#key-input");

    keyInput.addEventListener("keydown", (event) => {

        console.log("Key:", event.key);

        if (
            event.key === "Enter" &&
            keyInput.value.trim() !== ""
        ) {

            const li = document.createElement("li");

            li.textContent = keyInput.value.trim();

            document.querySelector("#key-list").append(li);

            keyInput.value = "";
        }
    });

    const hoverBox = document.querySelector("#hover-box");

    hoverBox.addEventListener("mouseover", () => {
        hoverBox.style.backgroundColor = "lightgreen";
    });

    hoverBox.addEventListener("mouseout", () => {
        hoverBox.style.backgroundColor = "";
    });

    const parent = document.querySelector("#event-parent");

    const child = document.querySelector("#event-child");

    parent.addEventListener("click", (event) => {

        console.log("Parent listener target:", event.target);

        console.log(
            "Parent listener currentTarget:",
            event.currentTarget
        );
    });

    child.addEventListener("click", (event) => {

        console.log("Child listener target:", event.target);

        console.log(
            "Child listener currentTarget:",
            event.currentTarget
        );

        // Stops event bubbling to the parent.
        event.stopPropagation();
    });
}


// TASK 8: Live Input
{
    // Prediction: Counter updates while typing.
    // Warning appears when fewer than 10 characters remain.

    const textarea = document.querySelector("#message-input");

    const counter = document.querySelector("#character-count");

    textarea.addEventListener("input", () => {

        const remaining = 100 - textarea.value.length;

        counter.textContent =
            `${textarea.value.length} / 100`;

        counter.classList.toggle(
            "warning",
            remaining < 10
        );
    });

    const password =
        document.querySelector("#password-input");

    const showPassword =
        document.querySelector("#show-password");

    showPassword.addEventListener("change", () => {

        password.type =
            showPassword.checked ? "text" : "password";
    });
}


// TASK 9: Event Delegation
{
    // Prediction: One listener on the ul handles
    // existing and newly added li elements.

    const list = document.querySelector("#delegation-list");

    list.addEventListener("click", (event) => {

        const item = event.target.closest("li");

        if (item && list.contains(item)) {

            item.classList.toggle("done");
        }
    });

    let itemNumber = 5;

    document.querySelector("#add-delegation-item")
        .addEventListener("click", () => {

            itemNumber++;

            const li = document.createElement("li");

            li.textContent = `New item ${itemNumber}`;

            list.append(li);
        });
}


// TASK 10: Build from Data
{
    // Prediction: Product cards are created from the array.
    // Search hides cards whose names do not match.

    const products = [
        {
            name: "Laptop",
            price: 55000,
            category: "Electronics"
        },
        {
            name: "Phone",
            price: 25000,
            category: "Electronics"
        },
        {
            name: "Notebook",
            price: 100,
            category: "Stationery"
        },
        {
            name: "Headphones",
            price: 2000,
            category: "Electronics"
        },
        {
            name: "Pen",
            price: 20,
            category: "Stationery"
        }
    ];

    const container =
        document.querySelector("#product-container");

    const search =
        document.querySelector("#product-search");

    const noResults =
        document.querySelector("#no-results");

    products.forEach((product) => {

        const card = document.createElement("div");

        card.classList.add("product-card");

        const name = document.createElement("h3");

        name.textContent = product.name;

        const price = document.createElement("p");

        price.textContent = `Price: ${product.price}`;

        const category = document.createElement("p");

        category.textContent =
            `Category: ${product.category}`;

        card.append(name, price, category);

        container.append(card);
    });

    search.addEventListener("input", () => {

        const typedText =
            search.value.toLowerCase().trim();

        let visibleCount = 0;

        container.querySelectorAll(".product-card")
            .forEach((card) => {

                const productName =
                    card.querySelector("h3")
                        .textContent.toLowerCase();

                const matches =
                    productName.includes(typedText);

                card.hidden = !matches;

                if (matches) {
                    visibleCount++;
                }
            });

        noResults.hidden = visibleCount !== 0;
    });
}


// TASK 11: Debug Challenge
{
    // Mistake 1:
    // Script is in head, so defer is required.
    // It is already added in index.html.

    // Mistake 2:
    // ID selector requires #.

    const btn = document.querySelector("#btn");

    // Mistake 3:
    // Pass function name, not function call.

    btn.addEventListener("click", showMessage);

    function showMessage() {

        // Mistake 4:
        // Correct spelling is innerHTML.

        document.getElementById("out").innerHTML = "Hello";
    }

    const items = document.querySelectorAll(".item");

    // Mistake 5:
    // NodeList uses forEach, not map.

    items.forEach((item) => {
        item.classList.add("seen");
    });

    const input = document.querySelector("#name");

    // Mistake 6:
    // value is a property, not a function.

    console.log(input.value);

    document.querySelector("#debug-form")
        .addEventListener("submit", (event) => {

            // Mistake 7:
            // preventDefault stops normal form page reload.

            event.preventDefault();

            console.log("sent");
        });
}
