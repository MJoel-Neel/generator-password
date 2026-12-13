"use strict";

(function () {
    const MAX_HISTORY_ITEMS = 10;
    let history = [];

    function add(value, type) {
        if (typeof value !== "string" || !value) {
            return;
        }

        history.unshift({
            value,
            type,
            createdAt: new Date()
        });

        history = history.slice(0, MAX_HISTORY_ITEMS);
        render();
    }

    function clear() {
        history = [];
        render();
    }

    function getValue(index) {
        return history[index]?.value ?? null;
    }

    function render() {
        const container = document.getElementById("history-list");

        if (!container) return;

        container.replaceChildren();

        if (history.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.className = "empty-state";
            emptyMessage.textContent =
                "Vos résultats récents apparaîtront ici.";

            container.appendChild(emptyMessage);
            return;
        }

        history.forEach((item, index) => {
            const row = document.createElement("div");
            row.className = "history-item";

            const content = document.createElement("div");
            content.className = "history-item-content";

            const value = document.createElement("p");
            value.className = "history-item-value";
            value.textContent = "••••••••••••";

            const meta = document.createElement("p");
            meta.className = "history-item-meta";

            const typeLabel = item.type === "passphrase"
                ? "Phrase secrète"
                : "Mot de passe";

            const time = item.createdAt.toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit"
            });

            meta.textContent = typeLabel + " · " + time;

            const copyButton = document.createElement("button");
            copyButton.type = "button";
            copyButton.textContent = "Copier";
            copyButton.dataset.historyIndex = String(index);

            content.append(value, meta);
            row.append(content, copyButton);
            container.appendChild(row);
        });
    }

    window.PasswordHistory = {
        add,
        clear,
        getValue,
        render
    };
})();
