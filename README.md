# Test Unitaire Débutant

Introduction aux tests unitaires en JavaScript avec **Jest**.



---

## Étape 1 — Initialisation du projet

```bash
npm init -y
```

Génère le fichier `package.json` avec les paramètres par défaut.

![npm init](capture/init%20.png)

---

## Étape 2 — Installation de Jest

```bash
npm install --save-dev jest
```

Installation de  Jest .

![jest install](capture/jest%20install.png)

---

## Étape 3 — Écriture du test et premier échec

Le test vérifie que la fonction `addition(19, 63)` retourne bien `82`.

```js
const { addition } = require('./math');

test('addition de 19 et 63 doit être égal à 82', () => {
    expect(addition(19, 63)).toBe(82);
});
```

Avant correction, le test échoue car les valeurs passées ou attendues étaient incorrectes.

![test raté](capture/test%20rat%C3%A9%20.png)

---

## Étape 4 — Correction


![correction](capture/correction%20.png)

---

## Étape 5 — Test réussi

```bash
npm test
```

![test réussi](capture/premeir%20test%20r%C3%A9ussi%20.png)

Le test passe : **1 passed, 1 total**.

---

