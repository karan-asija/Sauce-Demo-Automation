

export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.itemsAddedCount = 0;
    this.dropDown = page.locator('[data-test="product-sort-container"]');
  }

  async getItemCount() {
    return await this.inventoryItems.count();
  }

  async addItemByIndex(index) {
    await this.inventoryItems.nth(index).locator('button').click();
    this.itemsAddedCount++;
  }
   async addAllItemsToCart() {
    const count = await this.getItemCount();

    for (let i = 0; i < count; i++) {
      await this.addItemByIndex(i);
    }
  }


  async removeItemByIndex(index) {
    await this.inventoryItems.nth(index).locator('button').click();
    this.itemsAddedCount--;
  }

  async getCartCount() {
    return await this.cartBadge.isVisible()
      ? Number(await this.cartBadge.textContent())
      : 0;
  }


  async isCartBadgeCorrect() {
    const actual = await this.getCartCount();
    return actual === this.itemsAddedCount;
  }
  async applySort(option) {
    await this.page.selectOption('.product_sort_container', option);
  }


}

