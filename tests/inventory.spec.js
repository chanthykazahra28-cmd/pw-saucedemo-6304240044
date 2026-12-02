import { test, expect } from './fixtures.js';

test.describe('Pengujian halaman inventory', () => {

  test('menghapus produk dari keranjang', async ({ loggedIn, inventoryPage }) => {
    // Tambahkan dua produk
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');

    // Pastikan badge menunjukkan 2 produk
    await expect(inventoryPage.cartBadge).toHaveText('2');

    // Hapus produk pertama
    await inventoryPage.removeFromCart('Sauce Labs Backpack');

    // Pastikan tersisa 1 produk
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Hapus produk terakhir
    await inventoryPage.removeFromCart('Sauce Labs Bike Light');

    // Pastikan badge keranjang tidak terlihat
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('mengurutkan produk berdasarkan nama Z-A', async ({
    loggedIn,
    inventoryPage
  }) => {
    await inventoryPage.sortBy('za');

    const names = await inventoryPage.itemNames.allTextContents();

    expect(names).toEqual(
      [...names].sort((a, b) => b.localeCompare(a))
    );
  });

  test('mengurutkan produk berdasarkan harga tertinggi ke terendah', async ({
    loggedIn,
    inventoryPage
  }) => {
    await inventoryPage.sortBy('hilo');

    const prices = (await inventoryPage.itemPrices.allTextContents())
      .map(price => Number(price.replace('$', '')));

    expect(prices).toEqual(
      [...prices].sort((a, b) => b - a)
    );
  });

});