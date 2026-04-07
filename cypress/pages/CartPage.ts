export class CartPage {
    cartItems = () => cy.get('.cart_item');
    checkoutButton = () => cy.get('[data-test="checkout"]');
    removeButton = (itemName: string) =>
        cy.contains(".cart_item", itemName).find("button");
      continueShoppingButton = () => cy.get('[data-test="continue-shopping"]');
  }
  