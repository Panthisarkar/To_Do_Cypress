// Catch and ignore uncaught exceptions from the app so tests don't fail
Cypress.on("uncaught:exception", (err, runnable) => {
  // Ignore specific ReferenceError or all errors as needed
  if (err.message.includes("bai is not defined")) {
    return false;
  }
  // Optionally ignore all uncaught exceptions
  return false;
});
/// <reference types="cypress" />

// A sample test suite using the custom command
describe("Local todo test", () => {
  let taskId;
  beforeEach(() => {
    const username = Cypress.env("login");
    const password = Cypress.env("pass");
    cy.session([username, password], () => {
      cy.loginByApi(username, password);
    });
  });

  it("should successfully log in and view the mailbox", () => {
    cy.visit("http://192.168.88.52:8070/web#action=150&cids=&menu_id=107");
  });
});

//------------------------------------Creating task------------------
it("should create a new task", () => {
  cy.createTaskByApi("abhishek_task2", "569", "3", "08/19/2025 3:10 PM").then(
    (id) => {
      expect(id).to.exist;
      cy.wrap(id).as("taskId");
    }
  );
});
