"use strict";

/* Skills are stored as data and rendered safely with createElement/textContent. */
const skills = [
    "HTML", "CSS", "JavaScript", "Responsive Design",
    "Flexbox", "CSS Grid", "Git", "GitHub", "Accessibility"
];

function initTheme() {
    const themeButton = document.querySelector("#theme-toggle");
    if (themeButton === null) return;

    const root = document.documentElement;
    const updateButton = (isDark) => {
        themeButton.textContent = isDark ? "Light mode" : "Dark mode";
        themeButton.setAttribute("aria-pressed", String(isDark));
    };

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.classList.toggle("dark", prefersDark);
    updateButton(prefersDark);

    themeButton.addEventListener("click", () => {
        const isDark = root.classList.toggle("dark");
        updateButton(isDark);
    });
}

function initMenu() {
    const menuButton = document.querySelector("#menu-btn");
    const nav = document.querySelector("#main-nav");
    if (menuButton === null || nav === null) return;

    const closeMenu = () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    };

    menuButton.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth >= 768) closeMenu();
    });
}

function initBackToTop() {
    const button = document.querySelector("#back-to-top");
    if (button === null) return;

    const updateVisibility = () => {
        button.classList.toggle("visible", window.scrollY > 300);
    };

    window.addEventListener("scroll", updateVisibility);
    updateVisibility();

    button.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

function initFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".card");
    const status = document.querySelector("#filter-status");
    if (filterButtons.length === 0 || cards.length === 0) return;

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedFilter = button.dataset.filter;
            let visibleCount = 0;

            filterButtons.forEach((filterButton) => {
                filterButton.setAttribute(
                    "aria-pressed",
                    String(filterButton === button)
                );
            });

            cards.forEach((card) => {
                const matches = selectedFilter === "all" ||
                    card.dataset.category === selectedFilter;
                card.classList.toggle("hidden", !matches);
                if (matches) visibleCount += 1;
            });

            if (status !== null) {
                status.textContent = visibleCount === 0
                    ? "No projects in this category."
                    : "";
            }
        });
    });
}

function renderSkills(skillItems) {
    const list = document.querySelector("#skill-list");
    if (list === null) return;

    skillItems.forEach((skill) => {
        const item = document.createElement("li");
        item.classList.add("skill-chip");
        item.textContent = skill;
        list.append(item);
    });
}

function initFooterYear() {
    const yearElement = document.querySelector("#year");
    if (yearElement === null) return;
    yearElement.textContent = String(new Date().getFullYear());
}

function initContactForm() {
    const form = document.querySelector("#contact-form");
    const nameInput = document.querySelector("#name");
    const emailInput = document.querySelector("#email");
    const messageInput = document.querySelector("#message");
    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const messageError = document.querySelector("#message-error");
    const counter = document.querySelector("#counter");
    const status = document.querySelector("#form-status");

    if (
        form === null || nameInput === null || emailInput === null ||
        messageInput === null || nameError === null || emailError === null ||
        messageError === null || counter === null || status === null
    ) return;

    const updateCounter = () => {
        const length = messageInput.value.length;
        counter.textContent = `${length} / 300`;
        counter.classList.toggle("warning", 300 - length < 20);
    };

    messageInput.addEventListener("input", updateCounter);
    updateCounter();

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        const atIndex = email.indexOf("@");
        const dotIndex = email.indexOf(".", atIndex + 1);
        const emailValid = !email.includes(" ") &&
            atIndex > 0 && dotIndex > atIndex + 1 && dotIndex < email.length - 1;

        const nameMessage = name === "" ? "Please enter your name." : "";
        const emailMessage = emailValid ? "" : "Please enter a valid email address.";
        const messageMessage = message.length < 10
            ? "Message must be at least 10 characters." : "";

        nameError.textContent = nameMessage;
        emailError.textContent = emailMessage;
        messageError.textContent = messageMessage;
        status.textContent = "";

        if (nameMessage !== "") {
            nameInput.focus();
            return;
        }
        if (emailMessage !== "") {
            emailInput.focus();
            return;
        }
        if (messageMessage !== "") {
            messageInput.focus();
            return;
        }

        status.textContent = `Thanks, ${name}! Your message was received.`;
        form.reset();
        updateCounter();
        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
    });
}

/* Initialize each feature independently so missing elements on another page are safe. */
initTheme();
initMenu();
initBackToTop();
initFilters();
renderSkills(skills);
initFooterYear();
initContactForm();
