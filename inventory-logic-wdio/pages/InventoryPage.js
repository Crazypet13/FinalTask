class InventoryPage {
    get sortDropdown() { return $('//select[@data-test="product_sort_container"]'); }
    get itemPrices() { return $$('//div[@class="inventory_item_price"]'); }
    get cartBadge() { return $('//span[@class="shopping_cart_badge"]'); }

    async selectSort(optionText) {
        await this.sortDropdown.selectByVisibleText(optionText);
    }

    async getAllPrices() {
        const pricesText = await Promise.all(this.itemPrices.map(el => el.getText()));
        return pricesText.map(p => parseFloat(p.replace('$','')));
    }

    addItemToCart(itemName) {
        return $(`//div[text()="${itemName}"]/ancestor::div[@class="inventory_item"]//button[text()="Add to cart"]`).click();
    }

    removeItemFromCart(itemName) {
        return $(`//div[text()="${itemName}"]/ancestor::div[@class="inventory_item"]//button[text()="Remove"]`).click();
    }

    async getCartBadgeCount() {
        if (await this.cartBadge.isExisting()) {
            return parseInt(await this.cartBadge.getText());
        }
        return 0;
    }
}

module.exports = new InventoryPage();