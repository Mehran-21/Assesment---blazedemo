// Handles selecting a flight from search results
export class ReservationPage {
  chooseFlight(flightSeq) {
    cy.get('input[value="Choose This Flight"]').then($buttons => {
      const total = $buttons.length;
      if (flightSeq < 1 || flightSeq > total) {
        throw new Error(`Flight sequence ${flightSeq} is out of range (1-${total})`);
      }
      cy.wrap($buttons.eq(flightSeq - 1)).click();
    });
  }
}
