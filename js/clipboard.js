"use strict";

(function () {
    async function copyText(text) {
        if (typeof text !== "string" || text.length === 0) {
            throw new Error("Aucun résultat à copier.");
        }

if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return true;
        }

// Solution de repli pour les contextes où Clipboard API
        // n'est pas disponible.
        const temporaryInput = document.createElement("textarea");

temporaryInput.value = text;
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";

document.body.appendChild(temporaryInput);
        temporaryInput.select();

const copied = document.execCommand("copy");
        temporaryInput.remove();

if (!copied) {
            throw new Error("La copie n'a pas pu être effectuée.");
        }

return true;
    }

window.ClipboardManager = {
        copyText
    };
})();