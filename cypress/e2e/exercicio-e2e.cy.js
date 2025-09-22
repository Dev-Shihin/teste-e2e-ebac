/// <reference types="cypress" />

import CheckoutPage from "../support/page_objects/CheckoutPage";

context('Exercicio - Testes End-to-end - Fluxo de pedido', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve fazer um pedido na loja Ebac Shop de ponta a ponta', () => {
    cy.fixture('dadosCheckout').then((userData) => {
  
      cy.addProductToCart(0, 'M');
      cy.addProductToCart(1, 'L');
      cy.addProductToCart(2, 'S');
      cy.addProductToCart(3, 'XL');

      cy.visit('/carrinho/');
      cy.get('.cart_item', { timeout: 5000 }).should('have.length', 4);

      cy.get('.checkout-button').click();

      CheckoutPage
        .fillCheckoutForm(userData)
        .selectPaymentMethod()
        .acceptTerms()
        .placeOrder();
    });
  });
});