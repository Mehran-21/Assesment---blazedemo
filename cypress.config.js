const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    
    baseUrl: 'https://blazedemo.com',   // important
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/index.js',
  }
});
