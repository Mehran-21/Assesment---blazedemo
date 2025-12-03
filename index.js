// This file is automatically loaded before your test files.
// Put global configuration and behavior here.

// Ignore uncaught exceptions from the application
Cypress.on('uncaught:exception', (err, runnable) => {
  console.warn('Ignored uncaught exception from app:', err.message);
  // returning false prevents Cypress from failing the test
  return false;
});

// Optional: import helpers or custom commands
// import './helpers';
