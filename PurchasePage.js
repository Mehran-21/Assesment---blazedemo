// Handles filling the purchase form with random data
export class PurchasePage {
  fillRandomDetails() {
    const rand = Math.floor(Math.random() * 10000);
    const name = `User${rand}`;
    const address = `Address${rand}`;
    const city = `City${rand}`;
    const state = 'ST';
    const zip = String(10000 + rand).slice(0,5);
    const cardNumber = '411111111111' + String(rand).slice(0,4);
    const month = String(1 + Math.floor(Math.random() * 12)).padStart(2,'0');
    const year = String(2025 + Math.floor(Math.random() * 5));

    cy.get('#inputName').type(name);
    cy.get('#address').type(address);
    cy.get('#city').type(city);
    cy.get('#state').type(state);
    cy.get('#zipCode').type(zip);
    cy.get('#cardType').select('Visa');
    cy.get('#creditCardNumber').type(cardNumber);
    cy.get('#creditCardMonth').clear().type(month);
    cy.get('#creditCardYear').clear().type(year);
    cy.get('#nameOnCard').type(name);

    cy.get('input[type="submit"]').contains('Purchase').click();
  }
}
