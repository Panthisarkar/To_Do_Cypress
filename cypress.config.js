const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // baseUrl: "https://61efe41b61d5000008577c36--fervent-einstein-405a63.netlify.app", this is for the todo one
    // baseUrl: 'https://erptest.bajratechnologies.com', //this is for the bajra login
    baseUrl:'http://192.168.88.52:8070/',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
