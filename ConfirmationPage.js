// Handles validations on confirmation page
export class ConfirmationPage {
  verifyStatusAndPrice() {
    // Check status contains "PendingCapture"
    cy.contains('Status').next('td').should('contain', 'PendingCapture');

    // Check amount > 100
    cy.contains('Amount').next('td').invoke('text').then(text => {
      const price = parseFloat(text.replace(/[^0-9.]/g,''));
      expect(price).to.be.gt(100);
    });
  }
}
