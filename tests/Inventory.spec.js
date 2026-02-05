import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
test.describe('Sauce Demo Test Cases', () => {
    test.beforeEach('Verify login is successful with valid credentials', async ({page}) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(process.env.USERNAME, process.env.PASSWORD);

    })
    test('Verify inventory page loads successfully after login', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await expect(page).toHaveURL('/inventory.html');
        const itemCount = await inventoryPage.getItemCount();
        expect(itemCount).toBeGreaterThan(0);
    });
    test('Validate cart item count matches the total number of items added to cart @bug', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await inventoryPage.addAllItemsToCart();

        const isCorrect = await inventoryPage.isCartBadgeCorrect();
        await expect(isCorrect).toBe(false);
    });
    test('Verify cart item count updates correctly for a items but fails for items at index 2, 3, and 5 @bug', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await inventoryPage.addItemByIndex(2);

        const isCorrect = await inventoryPage.isCartBadgeCorrect();
        expect(isCorrect).toBe(false);
    });
    test('Verify cart item count updates correctly after removing an item from the cart @bug', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await inventoryPage.addItemByIndex(0);
        await inventoryPage.addItemByIndex(1);
        await inventoryPage.removeItemByIndex(1);

        const isCorrect = await inventoryPage.isCartBadgeCorrect();
        expect(isCorrect).toBe(false);
    });
    test('Verify that an alert is displayed when a filter is applied @bug', async({page}) => {
        const inventoryPage = new InventoryPage(page);
        let alertMessage = '';
        page.on('dialog', async (dialog) => {
            alertMessage = dialog.message();
            await dialog.accept();
        });
        await inventoryPage.applySort('Name (Z to A)');
        expect(alertMessage).toBe('Sorting is broken! This error has been reported to Backtrace.');
    })
    test('Verify if the description present on inventory page matches with description present inside.')

})
















































    // test('All products can be added to cart', async ({ page }) => {
    //     const inventoryPage = new InventoryPage(page);

    //     await inventoryPage.addAllItemsToCart();
    //     await inventoryPage.assertCartBadgeMatchesAddedItems();
    // });
//     test.skip('Add to cart works for supported products', async ({page}) => {
//         const inventoryPage = new InventoryPage(page);
//         await inventoryPage.addBackpack().click();
//     await expect(inventoryPage.cartBadge()).toHaveText('1');

//     await inventoryPage.addBike().click();
//     await expect(inventoryPage.cartBadge()).toHaveText('2');

//     await inventoryPage.addShirt().click();
//     await expect(inventoryPage.cartBadge()).toHaveText('3');
//   })
//   test('Cart badge updates correctly', async ({ page }) => {
//     const inventoryPage = new InventoryPage(page);

//     await inventoryPage.addBackpack().click();
//     await expect(inventoryPage.cartBadge()).toHaveText('1');
//   });
//   test.skip('Remove button removes item from cart', async ({ page }) => {
//     const inventoryPage = new InventoryPage(page);

//     await inventoryPage.addBackpack().click();
//     await inventoryPage.removeBackpack().click();

//     await expect(inventoryPage.cartBadge()).toHaveCount(0);
//   });
//   test('Product description page opens on click', async ({ page }) => {
//     const inventoryPage = new InventoryPage(page);
//     await inventoryPage.backpackDescription().first().click();
//     await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');
//   });