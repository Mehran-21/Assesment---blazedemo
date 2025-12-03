// Handles interactions on the home page (city selection)
export class HomePage {
  visit() {
    cy.visit('https://blazedemo.com');
  }

  selectCities(deptCity, desCity) {
    // Ensure we are selecting the correct city for the 'fromPort' dropdown (departure city)
    cy.get('select[name="fromPort"]').select(deptCity);

    // Ensure we are selecting the correct city for the 'toPort' dropdown (destination city)
    cy.get('select[name="toPort"]').select(desCity);

    // Submit the form by clicking "Find Flights"
    cy.get('input[type="submit"]').contains('Find Flights').click();
  }
}