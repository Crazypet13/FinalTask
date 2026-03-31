import assert from 'assert';
import LoginPage from '../pageobjects/login.page';
import InventoryPage from '../pageobjects/inventory.page';

describe('Feature: Inventory Logic Validation', function () {
    this.timeout(60000);

    beforeEach(async () => {
        await LoginPage.open(); 
        await browser.execute(() => window.localStorage.clear());
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
    });

    // --- Scenario 1: Sorting Validation ---
    describe('Scenario: Sorting Validation (Price Low to High)', () => {
        it('should sort all item prices in ascending order', async () => {
            await InventoryPage.sortByLowToHigh();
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
                await InventoryPage.addToCartButton(item1);
                await InventoryPage.addToCartButton(item2);

                // Verify cart badge
                const count = await InventoryPage.getCartCount();
                assert.strictEqual(count, 2, `Expected cart badge 2 but got ${count}`);
                

                // Remove an item
                await InventoryPage.removeButton(remove);

                // Verify cart badge updates
                const toRemove = await InventoryPage.getCartCount();
                assert.strictEqual(toRemove, 1, `Expected cart badge 1 but got ${toRemove}`);
            });
        });
    });
});