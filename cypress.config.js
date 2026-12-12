const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "wkfwey", // Вставьте сюда 6 символов, например 'abc123'
  e2e: {
    baseUrl: "http://localhost:8080",
    setupNodeEvents(on, config) {},
  },
});
