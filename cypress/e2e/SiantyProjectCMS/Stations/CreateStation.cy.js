describe("Stations", () => {
  // Creating Random data
  const email = `test_${Date.now()}@email.com`;

  const UpdatedName = `Station-${Math.random().toString(36).substring(2, 3).toUpperCase()}`;
  const UpdatedNumber = Math.floor( Math.random() * 9000000000 + 1000000000,).toString();
  const UpdatedNumber1 = Math.floor(Math.random() * 9000000000 + 1000000000,).toString();
  const UpdatedArabicName = Array.from({ length: 6 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28)),).join("");
  const UpdatedstationCode = `STN-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

  it("Create Station", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(400);

    // Visit Create form
    cy.get('[aria-label="Stations"]').trigger("mouseover").click({ force: true });
    cy.contains(".MuiListItemButton-root", "Stations List")
      .trigger("mouseover").click({ force: true });

    // ======================== Edit Station ================================= //

   cy.get('tbody tr').eq(1).find('td').eq(1).invoke('text').then((text) => {
  cy.get('input[placeholder="Name"]').type(text);
  cy.contains('button', /Submit/i).click({ force: true });
});
  
    cy.get('.MuiTableBody-root > :nth-child(1) > :nth-child(2)') .click({ multiple: true,force: true });

     // Fill form

    cy.get('[name="stationCode"]') .clear() .type(UpdatedstationCode);
    cy.get('[name="name"]') .clear() .type(UpdatedName);
    cy.get('[name="secondaryName"]') .clear() .type(UpdatedArabicName);
    cy.get('[name="numberOfTerminal"]') .clear() .type(15);
    cy.get('[name="target"]') .clear() .type(4000000);
    cy.get('[name="taxNumber"]') .clear() .type(UpdatedNumber1);
    cy.get('[name="phoneNumber1"]') .clear() .type(UpdatedNumber);
    cy.get('[name="email"]') .clear() .type(email);

    // Submit form
    cy.contains(/update/i).click(); // Click on submit button for search
    cy.contains('button',/yes/i).click()
    cy.wait(2000)

    cy.get("#importfile > input").selectFile("cypress/fixtures/download.png");
    cy.get("#form > .MuiButtonBase-root") .click({ multiple: true,force: true });
    cy.get('.flex > :nth-child(1) > .MuiButtonBase-root') .click({ multiple: true,force: true });

  });
});
