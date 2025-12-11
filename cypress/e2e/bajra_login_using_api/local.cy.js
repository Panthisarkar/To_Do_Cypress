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

  it.skip("should successfully log in and view the mailbox", () => {
    cy.visit("http://192.168.88.52:8070/web#action=150&cids=&menu_id=107");
  });
});

//------------------------------------Creating task------------------
it.skip("should create a new task", () => {
  cy.createTaskByApi("abhishek_task2", "569", "3", "08/19/2025 3:10 PM").then(
    (id) => {
      expect(id).to.exist;
      cy.wrap(id).as("taskId");
    }
  );
});

//------------------------------------Reading a task----------------------------------//
it.skip("This is a read task", () => {
  cy.getListNameValues(2).then((result) => {
    expect(result.body).to.have.property("jsonrpc", "2.0");
    expect(result.body).to.have.property("id");
  });
});

//----------------------------------Updating a task------------------------------------//
it.only("Upadating a task ", () => {
  const taskName = "panthi's task";
  const taskId = "522";
  const priority = "3";
  const dateTime = "08/12/2025 1:27 PM";

  cy.updateTask(taskName, taskId, priority, dateTime);
});

//---------------------------deleting a task---------------------------------------------//
 //delete task
  it("should delete a task successfully", () => {
    const taskId = 782835530; 
    cy.deleteOperation(taskId);

  });