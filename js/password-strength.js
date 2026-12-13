"use strict";

(function () {
    function estimateStrength(password) {
        if (typeof password !== "string" || password.length === 0) {
            return {
                score: 0,
                label: "En attente",
                hint: "Générez un résultat pour évaluer sa robustesse."
            };
        }

        let score = 0;

if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        if (password.length >= 16) score++;

const hasLowercase = /[a-z]/.test(password);
        const hasUppercase = /[A-Z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        const hasSymbol = /[^a-zA-Z0-9]/.test(password);

const categories = [
            hasLowercase,
            hasUppercase,
            hasNumber,
            hasSymbol
        ].filter(Boolean).length;

if (categories >= 2) score++;
        if (categories >= 3 && password.length >= 12) score++;
        if (categories === 4 && password.length >= 16) score++;

// Évite de présenter un résultat très court comme excellent.
        if (password.length < 8) {
            score = Math.min(score, 1);
        }

        score = Math.min(score, 4);

const results = [
            {
                label: "Très faible",
                hint: "Augmentez la longueur et la diversité des caractères."
            },
            {
                label: "Faible",
                hint: "Essayez une longueur plus importante."
            },
            {
                label: "Moyenne",
                hint: "Vous pouvez encore renforcer ce résultat."
            },
            {
                label: "Forte",
                hint: "Un résultat satisfaisant selon cette estimation."
            },
            {
                label: "Très forte",
                hint: "Bonne longueur et bonne diversité de caractères."
            }
        ];

return {
            score,
            ...results[score]
        };
    }

window.PasswordStrength = {
        estimateStrength
    };
})();