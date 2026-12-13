
"use strict";

(function () {
    const CHARACTER_SETS = {
        lowercase: "abcdefghijklmnopqrstuvwxyz",
        uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        numbers: "0123456789",
        symbols: "!@#$%^&*()-_=+[]{};:,.?/|~"
    };

    const AMBIGUOUS_CHARACTERS = new Set([
        "0", "O", "o",
        "1", "I", "l",
        "|", "`"
    ]);

    /**
     * Retourne un entier cryptographiquement aléatoire
     * compris entre 0 inclus et max exclus.
     *
     * La méthode par rejet évite le biais du modulo.
     */
    function secureRandomInt(max) {
        if (!Number.isSafeInteger(max) || max <= 0) {
            throw new Error("Limite aléatoire invalide.");
        }

        const range = 256;
        const limit = Math.floor(range / max) * max;

        if (max > range) {
            const values = new Uint32Array(1);
            const uint32Range = 0x100000000;
            const uint32Limit = Math.floor(uint32Range / max) * max;

            do {
                crypto.getRandomValues(values);
            } while (values[0] >= uint32Limit);

            return values[0] % max;
        }

        const values = new Uint8Array(1);

        do {
            crypto.getRandomValues(values);
        } while (values[0] >= limit);

        return values[0] % max;
    }

    function secureShuffle(array) {
        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {
            const j = secureRandomInt(i + 1);
            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }

    function getCharacterSets(options) {
        const selectedSets = [];

        for (const [key, characters] of Object.entries(CHARACTER_SETS)) {
            if (options[key]) {
                let filtered = characters;

                if (options.excludeAmbiguous) {
                    filtered = [...filtered]
                        .filter(char => !AMBIGUOUS_CHARACTERS.has(char))
                        .join("");
                }

                if (filtered.length > 0) {
                    selectedSets.push(filtered);
                }
            }
        }

        return selectedSets;
    }

    function generatePassword(options = {}) {
        const length = Number(options.length ?? 20);

        if (!Number.isInteger(length) || length < 4 || length > 128) {
            throw new Error(
                "La longueur doit être comprise entre 4 et 128 caractères."
            );
        }

        const selectedSets = getCharacterSets(options);

        if (selectedSets.length === 0) {
            throw new Error("Sélectionnez au moins une catégorie de caractères.");
        }

        if (options.requireEach && length < selectedSets.length) {
            throw new Error(
                "La longueur est trop courte pour respecter toutes les catégories sélectionnées."
            );
        }

        const allCharacters = selectedSets.join("");
        const result = [];

        if (options.requireEach) {
            for (const characterSet of selectedSets) {
                result.push(
                    characterSet[secureRandomInt(characterSet.length)]
                );
            }
        }

        while (result.length < length) {
            result.push(
                allCharacters[secureRandomInt(allCharacters.length)]
            );
        }

        return secureShuffle(result).join("");
    }

    window.PasswordGenerator = {
        generatePassword,
        secureRandomInt,
        secureShuffle
    };
})();
