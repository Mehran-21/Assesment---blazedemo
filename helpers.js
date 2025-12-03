import { HomePage } from './pages/HomePage';
import { ReservationPage } from './pages/ReservationPage';
import { PurchasePage } from './pages/PurchasePage';
import { ConfirmationPage } from './pages/ConfirmationPage';

// Valid departure and destination cities (matching BlazeDemo dropdowns)
const FROM_CITIES = ['Paris', 'Philadelphia', 'Boston', 'Portland', 'San Diego', 'Mexico City', 'São Paulo'];
const TO_CITIES = ['Buenos Aires', 'Rome', 'London', 'Berlin', 'Cairo', 'Dublin'];

/**
 * Main function to execute the end-to-end flight purchase flow
 * @param {string} [deptCity] Departure city (random if not provided)
 * @param {string} [desCity] Destination city (random if not provided)
 * @param {number} [flightSeq] Flight sequence (random if not provided)
 */
export function purchaseEndToEnd(deptCity, desCity, flightSeq) {
  const home = new HomePage();
  const reserve = new ReservationPage();
  const purchase = new PurchasePage();
  const confirm = new ConfirmationPage();

  // Random selection if not provided
  if (!deptCity) deptCity = FROM_CITIES[Math.floor(Math.random() * FROM_CITIES.length)];
  if (!desCity) {
    do {
      desCity = TO_CITIES[Math.floor(Math.random() * TO_CITIES.length)];
    } while (desCity === deptCity); // ensure they are different
  }

  // -------------------------------
  // VALIDATIONS
  // -------------------------------

  // 1. Check if departure and destination are the same
  if (deptCity === desCity) {
    throw new Error('Departure and destination cities cannot be the same');
  }

  // 2. Validate departure city must be in FROM_CITIES
  if (!FROM_CITIES.includes(deptCity)) {
    throw new Error(`Invalid departure city: ${deptCity}`);
  }

  // 3. Validate destination city must be in TO_CITIES
  if (!TO_CITIES.includes(desCity)) {
    throw new Error(`Invalid destination city: ${desCity}`);
  }

  // 4. Flight sequence validation or pick random 1-5
  if (flightSeq === undefined || flightSeq === null) {
    flightSeq = Math.floor(Math.random() * 5) + 1; // random flight between 1-5
  } else if (!Number.isInteger(flightSeq) || flightSeq < 1) {
    throw new Error('Flight sequence must be an integer >= 1');
  }

  // -------------------------------
  // E2E FLOW
  // -------------------------------

  // 1. Home page: Visit and select cities
  home.visit();
  home.selectCities(deptCity, desCity);

  // 2. Reservation page: Choose flight
  reserve.chooseFlight(flightSeq);

  // 3. Purchase page: Fill with random data
  purchase.fillRandomDetails();

  // 4. Confirmation page: Verify status and price
  confirm.verifyStatusAndPrice();
}
