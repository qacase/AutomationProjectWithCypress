export class InventoryPage {
    inventoryContainer = () => cy.get('.inventory_list');
    cartList = () => cy.get('[data-test="inventory-item"]');
    productImages = () => cy.get('.inventory_item_img img');
    addToCartButton = (itemName: string) =>
      cy.contains('.inventory_item', itemName).find('button');
    cartBadge = () => cy.get('.shopping_cart_badge');
    cartLink = () => cy.get('.shopping_cart_link');
    addProductToCart(itemName: string) {
      this.addToCartButton(itemName).click();
    }
    inventoryItems = () => cy.get(".inventory_item");
    productNames = () => cy.get(".inventory_item_name");
    productPrices = () => cy.get(".inventory_item_price");
    sortDropdown = () => cy.get('[data-test="product-sort-container"]');
    productDetailName = () => cy.get(".inventory_details_name");
    backToProductsButton = () => cy.get('[data-test="back-to-products"]');
  }