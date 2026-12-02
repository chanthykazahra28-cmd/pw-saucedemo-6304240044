import { test, expect, PASSWORD } from './fixtures.js';

// Data-driven: skenario yang sama dijalankan untuk dua user.
// Login lewat loginPage (bukan fixture loggedIn) karena user berganti-ganti.
const users = ['standard_user', 'problem_user'];

// Saat SHOW_BUG=1, test.fail() dimatikan supaya kegagalan asli terlihat
// (untuk screenshot laporan bug). Di CI variabel ini tidak diset.
const tampilkanBug = !!process.env.SHOW_BUG;

for (const user of users) {
  const diharapkanGagal = user === 'problem_user' && !tampilkanBug;

  test.describe(`Skenario ${user}`, () => {
    test(`[${user}] login lalu urutkan harga dari termurah`, async ({ loginPage, inventoryPage }) => {
      test.fail(diharapkanGagal, 'BUG: pengurutan harga (lohi) tidak mengubah urutan produk');

      await loginPage.goto();
      await loginPage.login(user, PASSWORD);
      await inventoryPage.sortBy('lohi');

      const harga = (await inventoryPage.itemPrices.allTextContents())
        .map((t) => Number(t.replace('$', '')));
      expect(harga).toEqual([...harga].sort((a, b) => a - b));
    });

    test(`[${user}] login lalu checkout sampai halaman Overview`, async ({
      loginPage, inventoryPage, cartPage, checkoutPage, page,
    }) => {
      // Dipisah dari test pengurutan agar bug checkout tidak tertutup bug pengurutan.
      test.fail(diharapkanGagal, 'BUG: checkout tidak sampai ke halaman Overview');

      await loginPage.goto();
      await loginPage.login(user, PASSWORD);
      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.checkout();
      await checkoutPage.fillInformation({
        firstName: 'Budi', lastName: 'Santoso', postalCode: '28711',
      });

      await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
    });
  });
}
