/// <reference types="cypress" />
import { purchaseEndToEnd } from '../support/helpers';

describe('BlazeDemo Flight Purchase Automation', () => {

  // Scenario 1: Boston → Berlin, flight 2
  it('Scenario 1: Boston → Berlin, flight 2', () => {
    purchaseEndToEnd('Boston', 'Berlin', 2);
  });

  // Scenario 2: Random cities & flight
  it('Scenario 2: Random cities & flight', () => {
    purchaseEndToEnd();
  });

  // Scenario 3: Invalid (Boston → Boston, flight 1)
  it('Scenario 3: Invalid (Boston → Boston, flight 1)', () => {
    cy.wrap(null).then(() => {
      expect(() => purchaseEndToEnd('Boston', 'Boston', 1))
        .to.throw('Departure and destination cities cannot be the same');
    });
  });

  // Scenario 4: Invalid flight sequence 0
  it('Scenario 4: Paris → Berlin, flight 0', () => {
    cy.wrap(null).then(() => {
      expect(() => purchaseEndToEnd('Paris', 'Berlin', 0))
        .to.throw('Flight sequence must be an integer >= 1');
    });
  });

  // Scenario 5: São Paulo → Dublin, flight 3
   it('Scenario 5: San Diego to Rome, flight #3', () => {
    purchaseEndToEnd('San Diego','Rome',3);
  });

});
