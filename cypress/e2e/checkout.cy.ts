import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import users from "../fixtures/users.json";


const loginPage = new LoginPage();
const inventoryPage = new InventoryPage();
const cartPage = new CartPage();
const checkoutPage = new CheckoutPage();

describe("Checkout Flow", () => {
    let username: string;
    let password: string;
  beforeEach(() => {
    cy.visit("/");
    ({ username, password } = users.standard);
    loginPage.login(username, password);
  });

  it("User can complete checkout successfully", () => {
    inventoryPage.addProductToCart("Sauce Labs Backpack");
    inventoryPage.cartBadge().should("contain", "1");
    inventoryPage.cartLink().click();
    cartPage.checkoutButton().click();
    checkoutPage.fillForm("John", "Doe", "12345");
    checkoutPage.finishButton().click();
    checkoutPage.successMessage().should("contain", "Thank you for your order!");
  });

  it("User cannot proceed without first name", () => {
    inventoryPage.addProductToCart("Sauce Labs Bike Light");
    inventoryPage.cartLink().click();
    cartPage.checkoutButton().click();
    checkoutPage.lastName().type("Doe");
    checkoutPage.zipCode().type("12345");
    checkoutPage.continueButton().click();
    cy.get('[data-test="error"]').should("contain", "First Name is required");
  });

  it("User cannot proceed without last name", () => {
    inventoryPage.addProductToCart("Sauce Labs Bolt T-Shirt");
    inventoryPage.cartLink().click();
    cartPage.checkoutButton().click();
    checkoutPage.firstName().type("John");
    checkoutPage.zipCode().type("12345");
    checkoutPage.continueButton().click();
    cy.get('[data-test="error"]').should("contain", "Last Name is required");
  });

  it("User cannot proceed without postal code", () => {
    inventoryPage.addProductToCart("Sauce Labs Fleece Jacket");
    inventoryPage.cartLink().click();
    cartPage.checkoutButton().click();
    checkoutPage.firstName().type("John");
    checkoutPage.lastName().type("Doe");
    checkoutPage.continueButton().click();
    cy.get('[data-test="error"]').should("contain", "Postal Code is required");
  });

  it("Cart should be empty after successful checkout", () => {
    inventoryPage.addProductToCart("Sauce Labs Onesie");
    inventoryPage.cartLink().click();
    cartPage.checkoutButton().click();
    checkoutPage.fillForm("Jane", "Smith", "45678");
    checkoutPage.finishButton().click();
    checkoutPage.successMessage().should("be.visible");
    cy.get(".shopping_cart_badge").should("not.exist");
  });

  it("User can cancel checkout and return to inventory", () => {
    inventoryPage.addProductToCart("Test.allTheThings() T-Shirt");
    inventoryPage.cartLink().click();
    cartPage.checkoutButton().click();
    cy.get('[data-test="cancel"]').click();
    inventoryPage.cartList().should("be.visible");
  });
});