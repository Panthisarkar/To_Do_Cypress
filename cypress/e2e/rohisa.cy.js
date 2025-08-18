describe("Signup Page Tests", () => {
  let testData;

  before(() => {
    cy.fixture("signup/signup_data").then((data) => {
      testData = data;
    });
  });

  beforeEach(() => {
    cy.visit("/");
    cy.get(".create-account").click();
    cy.get("form.container-signup-form").should("be.visible");
  });

  afterEach(() => {
    cy.log("--- Test Case Finished ---");
  });

  after(() => {
    cy.log("--- Signup Tests End ---");
  });

  it("should show required errors when all fields are empty", () => {
    cy.get("#username").clear();
    cy.get('input[name="gender"]').each(($el) => {
      cy.wrap($el).should("not.be.checked");
    });
    cy.get("#dob").clear();
    cy.get("#phone").clear();
    cy.get("#email").clear().blur();
    cy.get("app-button[text='Next']").should("be.disabled");
    cy.contains("Username is required").should("be.visible");
    cy.contains("Date of Birth is required").should("be.visible");
    cy.contains("Phone is required").should("be.visible");
    cy.contains("Email is required").should("be.visible");
  });

  it("should allow changing gender", () => {
    cy.get("form.container-signup-form").within(() => {
      cy.get('input[name="gender"]').should("have.length", 3);
      cy.get('input[name="gender"][value="male"]').check().should("be.checked");
      cy.get('input[name="gender"][value="female"]')
        .check()
        .should("be.checked");
      cy.get('input[name="gender"][value="others"]')
        .check()
        .should("be.checked");
    });
  });

  it("should show errors for invalid phone and email", () => {
    testData.invalidUsers.forEach((user) => {
      cy.Signup(
        user.name,
        user.dob,
        user.countryCode,
        user.phone,
        user.email,
        user.gender
      );
      cy.contains("Invalid Pattern").should("be.visible");
      if (user.phone.length !== 10 || /\D/.test(user.phone)) {
        cy.contains("Please enter a valid phone number").should("be.visible");
      }
      const today = new Date().toISOString().split("T")[0];
      if (user.dob > today) {
        cy.get(".btn").should("be.disabled");
      }
    });
  });

  it("should enable Next button and redirect to password page", () => {
    const user = testData.validUsers[0];
    cy.Signup(
      user.name,
      user.dob,
      user.countryCode,
      user.phone,
      user.email,
      user.gender
    );
    cy.get(".btn").should("not.be.disabled").click();
    cy.contains("Welcome To TODO App").should("be.visible");
  });

  it("should navigate to login page", () => {
    cy.get(".-login").click();
    cy.url().should("include", "/login");
  });

  it("should reset signup form after reload", () => {
    const user = testData.validUsers[0];
    cy.fillSignupForm(
      user.name,
      user.dob,
      user.countryCode,
      user.phone,
      user.email,
      user.gender
    );
    cy.reload();
    cy.get("#username").should("have.value", "");
    cy.get("#email").should("have.value", "");
  });
});

describe("Set Password Page Tests", () => {
  let testData;

  before(() => {
    cy.fixture("signup/signup_data").then((data) => {
      testData = data;
    });
  });

  beforeEach(() => {
    // Go through signup page with valid user
    cy.visit("/");
    cy.get(".create-account").click();
    const user = testData.validUsers[0];
    cy.Signup(
      user.name,
      user.dob,
      user.countryCode,
      user.phone,
      user.email,
      user.gender
    );
    cy.get(".btn").click();
    cy.contains("Welcome To TODO App").should("be.visible");
  });

  it("should show validation errors for invalid passwords", () => {
    testData.invalidPasswords.forEach((testCase) => {
      cy.get("#password").clear().type(testCase.password);
      cy.get("#confirmPassword").clear().type(testCase.confirmPassword).blur();
      cy.contains(testCase.expectedError).should("be.visible");
    });
  });

  it("should show error when passwords mismatch", () => {
    testData.mismatchPasswords.forEach((testCase) => {
      cy.get("#password").clear().type(testCase.password);
      cy.get("#confirmPassword").clear().type(testCase.confirmPassword).blur();
      cy.contains(testCase.expectedError).should("be.visible");
      cy.get(".btn").should("be.disabled");
    });
  });

  it("should accept valid passwords and navigate to dashboard", () => {
    testData.validPasswords.forEach((testCase) => {
      cy.get("#password").clear().type(testCase.password);
      cy.get("#confirmPassword").clear().type(testCase.confirmPassword);
      cy.get(".btn").should("not.be.disabled").click();
      cy.url().should("include", "/dashboard");
      cy.go("back"); // reset for next
    });
  });

  it("should toggle password visibility", () => {
    cy.get("#password").type("Abcd@123");
    cy.get(".toggle-password-visibility").click();
    cy.get("#password").invoke("attr", "type").should("eq", "text");
    cy.get(".toggle-password-visibility").click();
    cy.get("#password").invoke("attr", "type").should("eq", "password");
  });

  it("should navigate back to create account page", () => {
    cy.contains("Create new account").click();
    cy.get("form.container-signup-form").should("be.visible");
  });
});
