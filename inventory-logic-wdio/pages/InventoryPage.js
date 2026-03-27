class InventoryPage {
    get sortDropdown() { return $('//select[@class="product_sort_container"]'); }
    get inventoryPrices() { return $$('//div[@class="inventory_item_price"]'); }
    get cartBadge() { return $('//span[@class="shopping_cart_badge"]'); }

    addToCartButton(itemName) {
        return $(`//div[text()="${itemName}"]/ancestor::div[@class="inventory_item"]//button`);
    }

    removeButton(itemName) {
        return $(`//div[text()="${itemName}"]/ancestor::div[@class="inventory_item"]//button[text()="Remove"]`);
    }

    async sortByLowToHigh() {
        await this.sortDropdown.selectByVisibleText('Price (low to high)');
    }

    async getAllPrices() {
        const prices = await this.inventoryPrices.map(async (el) => {
            const text = await el.getText();
            return parseFloat(text.replace('$', ''));
        });
        return Promise.all(prices);
    }

    async addItem(itemName) {
        await this.addToCartButton(itemName).click();
    }

    async removeItem(itemName) {
        await this.removeButton(itemName).click();
    }

    async getCartCount() {
        if (!(await this.cartBadge.isExisting())) return 0;
        return parseInt(await this.cartBadge.getText());
    }
}

module.exports = new InventoryPage();