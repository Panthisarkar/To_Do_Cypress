

// Custom command to fill signup form
Cypress.Commands.add(
  "SignUp",
  (name, dob, countryCode, phone, email, gender) => {
    cy.get("#username").clear().type(name);
    cy.get("#dob").clear().type(dob);
    cy.get(".form-select").select(countryCode);
    cy.get("#phone").clear().type(phone);
    cy.get("#email").clear().type(email);
    cy.get(`input[name="gender"][value="${gender}"]`).check();
  }
);

Cypress.Commands.add('SessionLogin', () => {
  cy.session('admin-session', () => {
    cy.visit('/'); // visit login page
    cy.get('input[name="email"]').type(Cypress.env('validemail'));
    cy.get('input[name="password"]').type(Cypress.env('validpassword'));
    cy.get('app-button button').click();

// wait until token appears in localStorage
cy.window().its('localStorage.token').should('exist');
  });
});
