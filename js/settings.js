"use strict";

(function () {
    function initTheme() {
        const root = document.documentElement;
        const toggle = document.getElementById("theme-toggle");

        if (!toggle) return;

toggle.addEventListener("click", () => {
            const currentTheme = root.dataset.theme;
            const nextTheme = currentTheme === "dark" ? "light" : "dark";

root.dataset.theme = nextTheme;
            toggle.setAttribute(
                "aria-label",
                nextTheme === "dark"
                    ? "Activer le thème clair"
                    : "Activer le thème sombre"
            );
        });
    }

function initSettingsPanel() {
        const toggle = document.getElementById("settings-toggle");
        const panel = document.getElementById("settings-panel");

        if (!toggle || !panel) return;

toggle.addEventListener("click", () => {
            const isExpanded = toggle.getAttribute("aria-expanded") === "true";

toggle.setAttribute("aria-expanded", String(!isExpanded));
            panel.hidden = isExpanded;
        });
    }

function initModeSwitch() {
        const buttons = document.querySelectorAll("[data-mode]");
        const passwordSettings = document.getElementById("password-settings");
        const passphraseSettings = document.getElementById("passphrase-settings");

buttons.forEach(button => {
            button.addEventListener("click", () => {
                const selectedMode = button.dataset.mode;

buttons.forEach(item => {
                    const active = item === button;
                    item.classList.toggle("active", active);
                    item.setAttribute("aria-pressed", String(active));
                });

passwordSettings.hidden = selectedMode !== "password";
                passphraseSettings.hidden = selectedMode !== "passphrase";

window.dispatchEvent(
                    new CustomEvent("generator:modechange", {
                        detail: { mode: selectedMode }
                    })
                );
            });
        });

buttons.forEach(button => {
            button.setAttribute(
                "aria-pressed",
                String(button.classList.contains("active"))
            );
        });
    }

function init() {
        initTheme();
        initSettingsPanel();
        initModeSwitch();
    }

window.GeneratorSettings = {
        init
    };
})();