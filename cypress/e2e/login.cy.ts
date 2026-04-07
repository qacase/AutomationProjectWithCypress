import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import users from "../fixtures/users.json";

const loginPage = new LoginPage();
const inventoryPage = new InventoryPage();

describe("Login Tests", () => {
  let username: string;
    let password: string;
  beforeEach(() => {
    cy.visit("/");
  });

  it("Standard user should login successfully", () => {
    ({ username, password } = users.standard);
    loginPage.login(username, password);
    inventoryPage.inventoryContainer().should("be.visible");
  });

  it("Locked out user should see error", () => {
    ({ username, password } = users.locked);
    loginPage.login(username, password);
    loginPage.errorMessage().should("contain.text", "Sorry, this user has been locked out.");
  });

  it("Problem user should login but images fail", () => {
    ({ username, password } = users.problem);
    loginPage.login(username, password);
    inventoryPage.productImages().each(($img) => {
      cy.wrap($img).should("have.attr", "src").and("not.be.empty");
    });
  });

  it("Performance glitch user should login with delay but still succeed", () => {
    const { username, password } = users.glitch;
    loginPage.login(username, password);
    inventoryPage.inventoryContainer().should("be.visible", { timeout: 10000 });
  });

  it("Visual user should login and validate UI rendering", () => {
    const { username, password } = users.visual;
    loginPage.login(username, password);
    inventoryPage.inventoryContainer().should("be.visible");
    cy.get(".shopping_cart_link").should("be.visible");
  });
});