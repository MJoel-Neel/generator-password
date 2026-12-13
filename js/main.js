"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const output = document.getElementById("password-output");
    const generateButton = document.getElementById("generate-button");
    const copyButton = document.getElementById("copy-button");
    const feedback = document.getElementById("feedback");

    const strengthLabel = document.getElementById("strength-label");
    const strengthHint = document.getElementById("strength-hint");
    const strengthMeter = document.getElementById("strength-meter");

    const batchCount = document.getElementById("batch-count");
    const batchResults = document.getElementById("batch-results");
    const batchList = document.getElementById("batch-list");

    const historyList = document.getElementById("history-list");
    const clearHistoryButton = document.getElementById("clear-history");

    let currentMode = "password";
    let currentValue = "";
    let currentBatch = [];

    function showFeedback(message, isError = false) {
        feedback.textContent = message;
        feedback.classList.toggle("error", isError);
    }

    function getPasswordOptions() {
        return {
            length: Number(document.getElementById("password-length").value),
            lowercase: document.getElementById("lowercase").checked,
            uppercase: document.getElementById("uppercase").checked,
            numbers: document.getElementById("numbers").checked,
            symbols: document.getElementById("symbols").checked,
            excludeAmbiguous:
                document.getElementById("exclude-ambiguous").checked,
            requireEach: document.getElementById("require-each").checked
        };
    }

    function getPassphraseOptions() {
        return {
            wordCount: Number(document.getElementById("word-count").value),
            separator: document.getElementById("word-separator").value,
            addNumbers: document.getElementById("passphrase-numbers").checked
        };
    }

    function generateOne() {
        if (currentMode === "passphrase") {
            return window.PassphraseGenerator.generatePassphrase(
                getPassphraseOptions()
            );
        }

        return window.PasswordGenerator.generatePassword(
            getPasswordOptions()
        );
    }

    function updateStrength(value) {
        const result = window.PasswordStrength.estimateStrength(value);

        strengthLabel.textContent = result.label;
        strengthHint.textContent = result.hint;
        strengthMeter.setAttribute("aria-valuenow", String(result.score));

        const segments = strengthMeter.querySelectorAll(".strength-segment");

        segments.forEach((segment, index) => {
            segment.classList.toggle("active", index < result.score);
        });
    }

    function renderBatch(values) {
        batchList.replaceChildren();

        values.forEach((value, index) => {
            const row = document.createElement("div");
            row.className = "batch-item";

            const text = document.createElement("span");
            text.className = "batch-item-output";
            text.textContent = value;

            const button = document.createElement("button");
            button.type = "button";
            button.textContent = "Copier";
            button.dataset.batchIndex = String(index);

            row.append(text, button);
            batchList.appendChild(row);
        });

        batchResults.hidden = values.length <= 1;
    }

    function generate() {
        try {
            showFeedback("");

            const quantity = Number(batchCount.value);

            if (![1, 5, 10].includes(quantity)) {
                throw new Error("Quantité de génération invalide.");
            }

            currentBatch = [];

            for (let i = 0; i < quantity; i++) {
                currentBatch.push(generateOne());
            }

            currentValue = currentBatch[0];
            output.textContent = currentValue;

            copyButton.disabled = false;

            updateStrength(currentValue);
            renderBatch(currentBatch);

            currentBatch.forEach(value => {
                window.PasswordHistory.add(value, currentMode);
            });
            if (quantity === 1) {
                showFeedback("Votre résultat a été généré.");
            } else {
                showFeedback(quantity + " résultats ont été générés.");
            }
        } catch (error) {
            showFeedback(error.message || "Une erreur est survenue.", true);
        }
    }

    async function copyValue(value, button = null) {
        try {
            await window.ClipboardManager.copyText(value);

            showFeedback("Résultat copié dans le presse-papiers.");

            if (button) {
                const originalText = button.textContent;
                button.textContent = "Copié !";

                window.setTimeout(() => {
                    button.textContent = originalText;
                }, 1400);
            }
        } catch (error) {
            showFeedback(
                error.message || "Impossible de copier le résultat.",
                true
            );
        }
    }

    generateButton.addEventListener("click", generate);

    copyButton.addEventListener("click", () => {
        if (!currentValue) {
            showFeedback("Générez d'abord un résultat.", true);
            return;
        }

        copyValue(currentValue, copyButton);
    });

    batchList.addEventListener("click", event => {
        const button = event.target.closest("[data-batch-index]");

        if (!button) return;

        const index = Number(button.dataset.batchIndex);
        const value = currentBatch[index];

        if (value) {
            copyValue(value, button);
        }
    });

    historyList.addEventListener("click", event => {
        const button = event.target.closest("[data-history-index]");

        if (!button) return;

        const index = Number(button.dataset.historyIndex);
        const value = window.PasswordHistory.getValue(index);

        if (value) {
            copyValue(value, button);
        }
    });

    clearHistoryButton.addEventListener("click", () => {
        window.PasswordHistory.clear();
        showFeedback("Historique effacé.");
    });

    window.addEventListener("generator:modechange", event => {
        currentMode = event.detail.mode;

        currentValue = "";
        currentBatch = [];

        output.textContent = "Cliquez sur Générer";
        copyButton.disabled = true;

        batchResults.hidden = true;
        batchList.replaceChildren();

        updateStrength("");

        showFeedback("");
    });

    // État initial
    copyButton.disabled = true;
    window.GeneratorSettings.init();
    window.PasswordHistory.render();
    updateStrength("");
});