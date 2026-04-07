export class LoginPage {
    usernameInput = () => cy.get('[data-test="username"]');
    passwordInput = () => cy.get('[data-test="password"]');
    loginButton = () => cy.get('[data-test="login-button"]');
    errorMessage = () => cy.get('[data-test="error"]');
  
    login(username: string, password: string) {
      this.usernameInput().clear().type(username);
      this.passwordInput().clear().type(password);
      this.loginButton().click();
    }
  }