export class CheckoutPage {
    firstName = () => cy.get('[data-test="firstName"]');
    lastName = () => cy.get('[data-test="lastName"]');
    zipCode = () => cy.get('[data-test="postalCode"]');
    continueButton = () => cy.get('[data-test="continue"]');
    finishButton = () => cy.get('[data-test="finish"]');
    successMessage = () => cy.get('.complete-header');
  
    fillForm(first: string, last: string, zip: string) {
      this.firstName().type(first);
      this.lastName().type(last);
      this.zipCode().type(zip);
      this.continueButton().click();
    }
  }