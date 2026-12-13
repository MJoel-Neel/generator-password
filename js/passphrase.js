"use strict";

(function () {
    function generatePassphrase(options = {}) {
        const wordCount = Number(options.wordCount ?? 4);
        const separator = String(options.separator ?? "-");
        const addNumbers = Boolean(options.addNumbers);

if (!Number.isInteger(wordCount) || wordCount < 3 || wordCount > 10) {
            throw new Error(
                "Le nombre de mots doit être compris entre 3 et 10."
            );
        }

if (separator.length > 3) {
            throw new Error("Le séparateur ne peut pas dépasser 3 caractères.");
        }

        const words = window.PASSWORD_WORDLIST;

if (!Array.isArray(words) || words.length === 0) {
            throw new Error("La liste de mots est indisponible.");
        }

        const selectedWords = [];

for (let i = 0; i < wordCount; i++) {
            const index = window.PasswordGenerator.secureRandomInt(words.length);
            selectedWords.push(words[index]);
        }

        let passphrase = selectedWords.join(separator);

if (addNumbers) {
            const number = window.PasswordGenerator.secureRandomInt(10000);
            passphrase += separator + String(number).padStart(4, "0");
        }

return passphrase;
    }

window.PassphraseGenerator = {
        generatePassphrase
    };
})();