//---------------------------------------------------------------
describe("Dashboard  Automation", () => {
  let testData;

  // Load test data
  before(() => {
    cy.fixture("to_do/todo_dashboard").then((data) => {
      testData = data;
    });
  });

  // Use session login before each test
  beforeEach(() => {
    cy.SessionLogin();
    cy.visit("/");
  });

  // Dashboard UI checks
  it("should display all key dashboard sections", () => {
    // wrapper
    cy.get(".data-container.row.row-3").should("be.visible");

  });

  // Create new Task
  it("should allow creating a new task", () => {
    
    cy.get("button.btn").contains("Create new task").click();

    cy.get("mat-dialog-container#add-task").should("be.visible");

    // Check the form title inside modal
    cy.get("mat-dialog-container#add-task")
      .contains("p", "Create task")
      .should("be.visible");

    // Fill "Task name"
    cy.get("mat-dialog-container#add-task")
      .find('input[placeholder="Enter task name"]')
      .type(testData.task.title);

    // Select "Choose priority" and open it 
    cy.get('mat-select[formcontrolname="priority"]').click();

    // Select the option by text
    cy.get("mat-options")
      .should("be.visible") 
      .contains(testData.task.priority)
      .click();

    //Set date & time
    cy.get("mat-dialog-container#add-task")
      .find('input[placeholder="Choose date and time"]')
      .type(testData.task.date); 
    cy.log(testData.task.date);

    // Submit the task
    cy.get("mat-dialog-container#add-task")
      .contains("button", "Add Task")
      .click();

  });
});
