import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import users from "../fixtures/users.json";


const loginPage = new LoginPage();
const inventoryPage = new InventoryPage();
const cartPage = new CartPage();

describe("Cart Tests", () => {
    let username: string;
    let password: string;
  beforeEach(() => {
    cy.visit("/");
    ({ username, password } = users.standard);
    loginPage.login(username, password);
  });

  it("Add multiple items to cart", () => {
    inventoryPage.addProductToCart("Sauce Labs Backpack");
    inventoryPage.addProductToCart("Sauce Labs Bike Light");

    inventoryPage.cartBadge().should("contain", "2");
    inventoryPage.cartLink().click();

    cartPage.cartItems().should("have.length", 2);
  });

  it("Remove item from cart", () => {
    inventoryPage.addProductToCart("Sauce Labs Bolt T-Shirt");
    inventoryPage.cartBadge().should("contain", "1");
    inventoryPage.cartLink().click();

    cartPage.removeButton("Sauce Labs Bolt T-Shirt").click();

    cartPage.cartItems().should("have.length", 0);
    cy.get(".shopping_cart_badge").should("not.exist");
  });

  it("Cart persists after navigation", () => {
    inventoryPage.addProductToCart("Sauce Labs Fleece Jacket");
    inventoryPage.cartLink().click();

    cartPage.cartItems().should("have.length", 1);
    cartPage.continueShoppingButton().click();

    inventoryPage.inventoryContainer().should("be.visible");
    inventoryPage.cartBadge().should("contain", "1");

    inventoryPage.cartLink().click();
    cartPage.cartItems().should("have.length", 1);
  });

  it("Cart should be empty when no items are added", () => {
    inventoryPage.cartLink().click();
    cartPage.cartItems().should("have.length", 0);
  });
});