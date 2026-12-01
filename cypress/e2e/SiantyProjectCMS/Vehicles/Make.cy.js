describe("Vehicles", () => {
  
  // Creating Random data
  const randomName = `Make${Array.from({ length: 3 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("")}`;
  const randomName1 = `Make${Array.from({ length: 3 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("")}`;
  const randomArabicName = Array.from({ length: 6 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28)),).join("");
  const randomArabicName1 = Array.from({ length: 6 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28)),).join("");

  it("Create Make", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(2000);

    // Visit Create form
    cy.contains("Vehicles",{timeout:2000}).trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Makes",{timeout:2000})
      .trigger("mouseover")
      .click({ force: true });
    cy.get(".justify-between > .flex > div > .MuiButtonBase-root").click({
      force: true,
    });

    // Fill form
    cy.get('[name="title"]').type(randomName);
    cy.get('[name="secondaryTitle"]').type(randomArabicName);
    cy.get("#importfile > input").selectFile("cypress/fixtures/BMW PNG.jpg");
    cy.get(".PrivateSwitchBase-input").check();

    // Submit form

    cy.get(".formSubmitBtn > .MuiButtonBase-root").click();

    // ======================== Edit Make ================================= //

   cy.get('input[placeholder="Title"]').type(randomName);
    cy.contains(/SUBMIT/i).click(); // Click on submit button for search  
    cy.get('.MuiTableBody-root > :nth-child(1) > :nth-child(2)') .click({ multiple: true,force: true });

    // Fill form
    cy.get('[name="title"]').type(randomName1);
    cy.get('[name="secondaryTitle"]').type(randomArabicName1);
    cy.get("#importfile > input").selectFile("cypress/fixtures/BMW PNG.jpg");
    cy.get(".PrivateSwitchBase-input").check();

    // Submit form

    cy.get(".formSubmitBtn > .MuiButtonBase-root").click();

   // =============== Status change & Delete method ========================= //
   cy.get('input[placeholder="Title"]').type(randomName1);
   cy.contains(/SUBMIT/i).click(); // Click on submit button for search

     cy.contains(/active/i) .click({ multiple: true,force: true });
     cy.get('.MuiDialogActions-root > .MuiButton-contained') .click({ multiple: true,force: true });
     cy.contains('Status changed successfully')

     cy.contains(/inactive/i) .click({ multiple: true,force: true });
     cy.get('.MuiDialogActions-root > .MuiButton-contained') .click({ multiple: true,force: true });
     cy.contains('Status changed successfully')

    cy.get(":nth-child(1) > .MuiTableCell-paddingNone > .MuiBox-root > #long-button",).click({ force: true });
    cy.contains("Delete").click({ force: true });
    cy.get(".MuiDialogActions-root > .MuiButton-contained").click({force: true,});
    
  });

  });
