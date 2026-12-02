\# pw-saucedemo



!\[Playwright Tests](https://github.com/chanthykazahra28-cmd/pw-saucedemo-6304240044/actions/workflows/playwright.yml/badge.svg)



Test otomasi end-to-end untuk aplikasi \[Swag Labs](https://www.saucedemo.com) dengan Playwright (JavaScript), Page Object Model, custom fixture, test data-driven, dan GitHub Actions (matrix Chromium, Firefox, WebKit).



\- Nama: Chanthyka Zahra Amanda

\- NIM: 6304240044



\## Cara menjalankan di lokal

```bash

npm ci

npx playwright install

npx playwright test

npx playwright show-report

```



\## Struktur folder

```

pw-saucedemo/

|-- .github/workflows/playwright.yml

|-- pages/ (LoginPage, InventoryPage, CartPage, CheckoutPage)

|-- tests/ (fixtures, login, checkout, inventory, problem-user)

|-- playwright.config.js

`-- package.json

```



\## Catatan

Test problem\_user ditandai test.fail() karena memang menemukan bug aplikasi, sehingga pipeline tetap hijau.

