class CheckoutPage {
  elements = {
    firstName: () => cy.get('#billing_first_name'),
    lastName: () => cy.get('#billing_last_name'),
    address: () => cy.get('#billing_address_1'),
    city: () => cy.get('#billing_city'),
    postcode: () => cy.get('#billing_postcode'),
    phone: () => cy.get('#billing_phone'),
    email: () => cy.get('#billing_email'),
    codPayment: () => cy.get('#payment_method_cod'),
    termsCheckbox: () => cy.get('#terms'),
    placeOrderButton: () => cy.get('#place_order')
  }

  fillCheckoutForm(userData) {
    const nameParts = userData.name.split(' ');
    
    this.elements.firstName().type(nameParts[0]);
    this.elements.lastName().type(nameParts[1] || 'Silva');
    this.elements.address().type(userData.address);
    this.elements.city().type(userData.city);
    this.elements.postcode().type(userData.postcode);
    this.elements.phone().type(userData.phone);
    this.elements.email().type(userData.email);
    
    return this;
  }

  selectPaymentMethod() {
    this.elements.codPayment().check();
    return this;
  }

  acceptTerms() {
    this.elements.termsCheckbox().check({ force: true });
    return this;
  }

  placeOrder() {
    this.elements.placeOrderButton().click();
    return this;
  }
}

export default new CheckoutPage();