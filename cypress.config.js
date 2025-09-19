const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    urlBase: 'https://www.automationexercise.com',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
