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

Cypress.Commands.add("SessionLogin", () => {
  cy.session("admin-session", () => {
    cy.visit("/"); // visit login page
    cy.get('input[name="email"]').type(Cypress.env("validemail"));
    cy.get('input[name="password"]').type(Cypress.env("validpassword"));
    cy.get("app-button button").click();

    // wait until token appears in localStorage
    cy.window().its("localStorage.token").should("exist");
  });
});

//----------------------------------------------------This is Bajra login via api----------------------------------------------//

Cypress.Commands.add("loginByApi", () => {
  // Use cy.env() to retrieve your credentials from cypress.env.json
  const username = Cypress.env("username");
  const password = Cypress.env("password");

  cy.log("Programmatically logging in via API...");

  //  Visit the login page to get the CSRF token.
  cy.visit("/web/login");

  // Get the hidden input field that contains the CSRF token.
  // We use .then() to get the value of the token.
  cy.get('input[name="csrf_token"]').then(($token) => {
    const csrfToken = $token.val();

    //Use cy.request() to send the login POST request.
    cy.request({
      method: "POST",
      url: "/web/login",
      // We set form: true so Cypress automatically encodes the body as form data.
      form: true,
      body: {
        csrf_token: csrfToken,
        login: username,
        password: password,
      },
    }).then((response) => {
      // The status code will be a 303 Redirect on success.
      expect(response.status).to.eq(200);

      cy.getCookie("session_id").should("exist");
    });
  });
});

//-------------------------------------------login in the local -------------------
Cypress.Commands.add("loginByApi", () => {
  // Use cy.env() to retrieve your credentials from cypress.env.json
  const username = Cypress.env("login");
  const password = Cypress.env("pass");

  cy.log("Programmatically logging in via API...");

  // Step 1: Visit the login page to get the CSRF token.
  cy.visit("/web/login");

  // Get the hidden input field that contains the CSRF token.
  // We use .then() to get the value of the token.
  cy.get('input[name="csrf_token"]').then(($token) => {
    const csrfToken = $token.val();

    // Step 2: Use cy.request() to send the login POST request.
    cy.request({
      method: "POST",
      url: "/web/login",
      // We set form: true so Cypress automatically encodes the body as form data.
      form: true,
      body: {
        csrf_token: csrfToken,
        login: username,
        password: password,
      },
    }).then((response) => {
      // The status code will be a 303 Redirect on success.
      expect(response.status).to.eq(200);
      cy.getCookie("session_id").should("exist");
    });
  });
});

//-------------------Create task using API-----------------//

// CREATE
Cypress.Commands.add(
  "createTaskByApi",
  (taskName, userId, priority, dueDate) => {
    return cy
      .request({
        method: "POST",
        url: "/web/dataset/call_kw/todo.task/create_task",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: {
          jsonrpc: "2.0",
          method: "call",
          params: {
            args: [taskName, userId, priority, dueDate],
            kwargs: {
              context: {
                lang: "en_US",
                tz: "Europe/Brussels",
                uid: userId,
                allowed_company_ids: [1],
              },
            },
            model: "todo.task",
            method: "create_task",
          },
          id: Date.now(),
        },
      })
      .then((resp) => {
        expect(resp.status).to.eq(200);
        return resp.body.result;
      });
  }
);

//-------------------------Reading a task---------------------------------//
Cypress.Commands.add('getListNameValues', (userId) => {
  return cy.request({
    method: 'POST',
    url: '/web/dataset/call_kw/todo.list.category/get_list_name_values',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
    },
    body: {
      jsonrpc: '2.0',
      method: 'call',
      params: {
        args: [],
        kwargs: {
          context: {
            lang: 'en_US',
            tz: 'Europe/Brussels',
            uid: userId,
            allowed_company_ids: [1],
          },
        },
      },
      id: Date.now(),
    },
  }).then((resp) => {
    expect(resp.status).to.eq(200);
    return resp.body.result; // return raw Odoo response
  });
});



//----------------------------------Updating a task------------------------------------//
Cypress.Commands.add("updateTask", (taskName, taskId, priority, dateTime) => {
  return cy.request({
    method: "POST",
    url: "/web/dataset/call_kw/todo.task/update_tasks",
    body: {
      jsonrpc: "2.0",
      method: "call",
      params: {
        model: "todo.task",
        method: "update_tasks",
        args: [taskName, taskId, priority, dateTime],
        kwargs: {}
      },
      id: 608396858
    }
  }).then((response) => {
    expect(response.status).to.eq(200);
  });
});

//--------------------------------------------Deleting a task--------------------------//
it.only("Deleting a task", ()=>{
  Cypress.Commands.add("deleteOperation", (taskId) => {
  return cy.request({
    method: "POST",
    url: "/web/dataset/call_kw/todo.task/delete_task",
    body: {
      jsonrpc: "2.0",
      method: "call",
      params: {
        model: "todo.task",
        method: "delete_task",
        args: [taskId],
        kwargs: {}
      },
      id: 782835530
    }
  }).then((response) => {
    expect(response.status).to.eq(200);       
  });
});
})