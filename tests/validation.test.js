"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { webcrypto } = require("node:crypto");

const context = {
    window: {},
    crypto: webcrypto
};

vm.createContext(context);

function loadScript(relativePath) {
    const filePath = path.join(__dirname, "..", relativePath);
    const code = fs.readFileSync(filePath, "utf8");
    vm.runInContext(code, context);
}

loadScript("js/generator.js");
loadScript("data/wordlist.js");
loadScript("js/passphrase.js");
loadScript("js/password-strength.js");

test("génère une phrase avec le nombre de mots demandé", () => {
    const phrase = context.window.PassphraseGenerator.generatePassphrase({
        wordCount: 4,
        separator: "-"
    });

    assert.equal(phrase.split("-").length, 4);
});

test("ajoute un nombre lorsque l'option est activée", () => {
    const phrase = context.window.PassphraseGenerator.generatePassphrase({
        wordCount: 4,
        separator: "-",
        addNumbers: true
    });

    assert.match(phrase, /-\d{4}$/);
});

test("refuse un nombre de mots inférieur à 3", () => {
    assert.throws(
        () => context.window.PassphraseGenerator.generatePassphrase({
            wordCount: 2
        }),
        /nombre de mots/
    );
});

test("refuse un nombre de mots supérieur à 10", () => {
    assert.throws(
        () => context.window.PassphraseGenerator.generatePassphrase({
            wordCount: 11
        }),
        /nombre de mots/
    );
});

test("refuse un séparateur trop long", () => {
    assert.throws(
        () => context.window.PassphraseGenerator.generatePassphrase({
            wordCount: 4,
            separator: "----"
        }),
        /séparateur/
    );
});

test("estime la robustesse d'un mot de passe vide", () => {
    const result = context.window.PasswordStrength.estimateStrength("");

    assert.equal(result.score, 0);
    assert.equal(result.label, "En attente");
});

test("limite le score d'un mot de passe très court", () => {
    const result = context.window.PasswordStrength.estimateStrength("Ab1!");

    assert.ok(result.score <= 1);
});

test("retourne un score compris entre 0 et 4", () => {
    const result = context.window.PasswordStrength.estimateStrength(
        "V9!rT2#pL8@qM5$x"
    );

    assert.ok(result.score >= 0);
    assert.ok(result.score <= 4);
});
