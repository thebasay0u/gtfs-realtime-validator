(function () {
    var storageKey = "gtfsRtValidatorTheme";

    function readTheme() {
        try {
            return window.localStorage.getItem(storageKey);
        } catch (error) {
            return null;
        }
    }

    function saveTheme(theme) {
        try {
            window.localStorage.setItem(storageKey, theme);
        } catch (error) {
            // The toggle remains usable when browser storage is unavailable.
        }
    }

    function setTheme(button, theme) {
        var isDark = theme === "dark";
        document.body.classList.toggle("dark-mode", isDark);
        button.setAttribute("aria-pressed", isDark ? "true" : "false");
        button.textContent = isDark ? "Light mode" : "Dark mode";
        saveTheme(theme);
    }

    function addToggle() {
        var header = document.querySelector(".navbar .navbar-header");
        if (!header) {
            return;
        }

        var button = document.createElement("button");
        button.type = "button";
        button.className = "theme-toggle";
        button.setAttribute("aria-label", "Toggle dark mode");
        header.appendChild(button);

        setTheme(button, readTheme() === "dark" ? "dark" : "light");
        button.addEventListener("click", function () {
            setTheme(button, document.body.classList.contains("dark-mode") ? "light" : "dark");
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", addToggle);
    } else {
        addToggle();
    }
}());
