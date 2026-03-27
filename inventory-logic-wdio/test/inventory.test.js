const LoginPage = require('../pages/login.page');
const InventoryPage = require('../pages/inventory.page');

describe('Inventory Logic Flow', () => {

    const items = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];

    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
    });

    it('UC-1 Sorting Validation', async () => {

        // Given I am on the inventory page
        // (handled in beforeEach)

        // When I sort items by Price (low to high)
        await InventoryPage.sortByLowToHigh();

        // Then the prices should be sorted in ascending order
        const prices = await InventoryPage.getAllPrices();
        const sorted = [...prices].sort((a, b) => a - b);

        expect(prices).toEqual(sorted);
    });

    it('UC-2 Cart State Logic', async () => {

        // Given I am on the inventory page

        // When I add two items to the cart
        for (const item of items) {
            await InventoryPage.addItem(item);
        }

        // Then the cart badge should show 2
        let count = await InventoryPage.getCartCount();
        expect(count).toBe(2);

        // When I remove one item
        await InventoryPage.removeItem(items[0]);

        // Then the cart badge should update to 1
        count = await InventoryPage.getCartCount();
        expect(count).toBe(1);
    });

});