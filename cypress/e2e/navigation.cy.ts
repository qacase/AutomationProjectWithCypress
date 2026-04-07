import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import users from "../fixtures/users.json";


const loginPage = new LoginPage();
const inventoryPage = new InventoryPage();
const cartPage = new CartPage();

describe("Navigation Tests", () => {
    let username: string;
    let password: string;
  beforeEach(() => {
    cy.visit("/");
    ({ username, password } = users.standard);
    loginPage.login(username, password);
  });

  it("should navigate from inventory to cart", () => {
    inventoryPage.addProductToCart("Sauce Labs Backpack");
    inventoryPage.cartLink().click();
    cartPage.cartItems().should("have.length", 1);
  });

  it("should navigate directly to checkout page", () => {
    inventoryPage.addProductToCart("Sauce Labs Bike Light");
    inventoryPage.cartLink().click();
    cartPage.checkoutButton().click();
    cy.get('[data-test="firstName"]').should("be.visible");
  });
});