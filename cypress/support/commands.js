Cypress.Commands.add('addProductToCart', (productIndex, size) => {
  cy.get('.type-product').eq(productIndex).click();
  cy.get('.product', { timeout: 10000 }).should('be.visible');
  
  cy.get('.variations_form', { timeout: 5000 }).should('be.visible');
  cy.wait(2000);
  
  cy.get('.variable-item-span-button').then($buttons => {
    const sizeButton = $buttons.filter((i, btn) => 
      btn.textContent.includes(size) && !btn.classList.contains('disabled')
    ).first();
    
    if (sizeButton.length) {
      cy.wrap(sizeButton).click({ force: true });
    } else {
      cy.get('.variable-item-span-button:not(.disabled)').first().click({ force: true });
    }
  });
  
  cy.wait(1500);
  
  cy.get('.variable-item-span-button:not(.disabled)').then($buttons => {
    const colorButtons = $buttons.filter((i, btn) => 
      !btn.textContent.match(/^(XS|S|M|L|XL)$/) && !btn.classList.contains('disabled')
    );
    
    if (colorButtons.length > 0) {
      cy.wrap(colorButtons.first()).click({ force: true });
    } else {
      cy.get('.variable-item-span-button:not(.disabled)').first().click({ force: true });
    }
  });
  
  cy.wait(1500);
  
  cy.get('.single_add_to_cart_button').should('be.enabled').click();
  cy.get('.woocommerce-message', { timeout: 8000 })
    .should('be.visible')
    .and('contain', 'adicionado');
  
  cy.visit('/');
});