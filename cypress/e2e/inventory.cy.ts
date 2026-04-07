import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import users from "../fixtures/users.json";

const loginPage = new LoginPage();
const inventoryPage = new InventoryPage();

describe("Inventory Page Tests", () => {
    let username: string;
    let password: string;
  beforeEach(() => {
    cy.visit("/");
    ({ username, password } = users.standard);
    loginPage.login(username, password);
  });

  it("should display all products", () => {
    inventoryPage.inventoryContainer().should("be.visible");
    inventoryPage.inventoryItems().should("have.length", 6);
  });

  it("should sort products by price low to high", () => {
    inventoryPage.sortDropdown().select("Price (low to high)");
    inventoryPage.productPrices().then(($prices) => {
      const values = [...$prices].map((el) => parseFloat(el.innerText.replace("$", "")));
      const sorted = [...values].sort((a, b) => a - b);
      cy.wrap(values).should("deep.equal", sorted);
    });
  });

  it("should sort products by name Z to A", () => {
    inventoryPage.sortDropdown().select("Name (Z to A)");
    inventoryPage.productNames().then(($els) => {
      const names = [...$els].map((el) => el.textContent!.trim());
      const sorted = [...names].sort((a, b) => b.localeCompare(a));
      cy.wrap(names).should("deep.equal", sorted);
    });
  });

  it("should open product detail page and go back", () => {
    inventoryPage.productNames().contains("Sauce Labs Backpack").click();
    inventoryPage.productDetailName().should("contain.text", "Sauce Labs Backpack");
    inventoryPage.backToProductsButton().click();
    inventoryPage.inventoryContainer().should("be.visible");
  });

  it("should toggle add/remove button correctly", () => {
    const productName = "Sauce Labs Bolt T-Shirt";
    inventoryPage.addToCartButton(productName).click();
    inventoryPage.addToCartButton(productName).should("contain.text", "Remove");
    inventoryPage.addToCartButton(productName).click();
    inventoryPage.addToCartButton(productName).should("contain.text", "Add to cart");
  });

  it("should persist cart badge after page reload", () => {
    inventoryPage.addProductToCart("Sauce Labs Onesie");
    inventoryPage.cartBadge().should("contain", "1");
    cy.reload();
    inventoryPage.cartBadge().should("contain", "1");
  });

  it("should ensure product names are unique", () => {
    inventoryPage.productNames().then(($names) => {
      const values = [...$names].map((el) => el.textContent!.trim());
      const uniqueCount = new Set(values).size;
      cy.wrap({ uniqueCount }).its("uniqueCount").should("eq", values.length);
    });
  });

  it("should validate all product images are loading", () => {
    inventoryPage.productImages().each(($img) => {
      cy.wrap($img)
        .should("be.visible")
        .and("have.attr", "src")
        .and("include", ".jpg");
    });
  });

  it("should display correct price format with $ sign", () => {
    inventoryPage.productPrices().each(($price) => {
      cy.wrap($price.text().trim()).should("match", /^\$\d+(\.\d{2})?$/);
    });
  });
});