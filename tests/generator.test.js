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

const generatorPath = path.join(__dirname, "../js/generator.js");
const generatorCode = fs.readFileSync(generatorPath, "utf8");

vm.runInContext(generatorCode, context);

const generatePassword =
    context.window.PasswordGenerator.generatePassword;

test("génère un mot de passe de la longueur demandée", () => {
    const password = generatePassword({
        length: 20,
        lowercase: true,
        uppercase: true,
        numbers: true,
        symbols: true
    });

assert.equal(password.length, 20);
});

test("inclut les catégories sélectionnées lorsque requireEach est activé", () => {
    const password = generatePassword({
        length: 20,
        lowercase: true,
        uppercase: true,
        numbers: true,
        symbols: true,
        requireEach: true
    });

assert.match(password, /[a-z]/);
    assert.match(password, /[A-Z]/);
    assert.match(password, /[0-9]/);
    assert.match(password, /[^a-zA-Z0-9]/);
});

test("refuse une longueur inférieure à 4", () => {
    assert.throws(
        () => generatePassword({
            length: 3,
            lowercase: true
        }),
        /longueur/
    );
});

test("refuse une longueur supérieure à 128", () => {
    assert.throws(
        () => generatePassword({
            length: 129,
            lowercase: true
        }),
        /longueur/
    );
});

test("refuse une génération sans catégorie sélectionnée", () => {
    assert.throws(
        () => generatePassword({
            length: 20,
            lowercase: false,
            uppercase: false,
            numbers: false,
            symbols: false
        }),
        /catégorie/
    );
});

test("refuse une longueur insuffisante pour toutes les catégories", () => {
    assert.throws(
        () => generatePassword({
            length: 3,
            lowercase: true,
            uppercase: true,
            numbers: true,
            symbols: true,
            requireEach: true
        }),
        /trop courte/
    );
});

test("exclut les caractères ambigus", () => {
    const password = generatePassword({
        length: 128,
        lowercase: true,
        uppercase: true,
        numbers: true,
        symbols: true,
        excludeAmbiguous: true
    });

assert.doesNotMatch(password, /[0Oo1Il|`]/);
});

test("génère uniquement les caractères de la catégorie choisie", () => {
    const password = generatePassword({
        length: 30,
        lowercase: true,
        uppercase: false,
        numbers: false,
        symbols: false,
        requireEach: true
    });

    assert.match(password, /^[a-z]+$/);
});