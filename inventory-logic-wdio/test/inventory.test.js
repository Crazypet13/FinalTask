const assert = require('assert');
const LoginPage = require('../pages/login.page');
const InventoryPage = require('../pages/inventory.pages');

describe('Feature: Inventory Logic Validation', function () {
    this.timeout(60000);

    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
    });

    // --- Scenario 1: Sorting Validation ---
    describe('Scenario: Sorting Validation (Price Low to High)', () => {
        it('should sort all item prices in ascending order', async () => {
            await InventoryPage.selectSort('Price (low to high)');
            const prices = await InventoryPage.getAllPrices();
            const sorted = [...prices].sort((a,b) => a-b);
            assert.deepStrictEqual(prices, sorted, 'Prices are not sorted correctly!');
        });
    });

    // --- Scenario 2: Cart State Logic ---
    describe('Scenario Outline: Cart State Logic', () => {
        const testCases = [
            { item1: 'Sauce Labs Backpack', item2: 'Sauce Labs Bike Light', remove: 'Sauce Labs Backpack' },
            { item1: 'Sauce Labs Bolt T-Shirt', item2: 'Sauce Labs Fleece Jacket', remove: 'Sauce Labs Bolt T-Shirt' }
        ];

        testCases.forEach(({item1, item2, remove}) => {
            it(`should add ${item1} and ${item2} and then remove ${remove}`, async () => {
                // Add items
                await InventoryPage.addItemToCart(item1);
                await InventoryPage.addItemToCart(item2);

                // Verify cart badge
                let count = await InventoryPage.getCartBadgeCount();
                assert.strictEqual(count, 2, `Expected cart badge 2 but got ${count}`);

                // Remove an item
                await InventoryPage.removeItemFromCart(remove);

                // Verify cart badge updates
                count = await InventoryPage.getCartBadgeCount();
                assert.strictEqual(count, 1, `Expected cart badge 1 but got ${count}`);
            });
        });
    });
});