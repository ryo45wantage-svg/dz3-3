Cypress.Commands.add("createUser", (userData) => {
  return cy.request({
    method: "POST",
    url: "/users",
    body: userData,
  });
});

Cypress.Commands.add("deleteUser", (userId) => {
  return cy.request({
    method: "DELETE",
    url: `/users/${userId}`,
    failOnStatusCode: false,
  });
});
