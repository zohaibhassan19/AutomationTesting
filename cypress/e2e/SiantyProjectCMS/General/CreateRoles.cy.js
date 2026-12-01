describe("General", () => {
  // Creating Random data
  const randomRoleName = `Role${Array.from({ length: 3 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("")}`;
  const randomValidDescription = "Sgf".repeat(1);
  const randomArabicName = Array.from({ length: 6 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28)),).join("");

  it("Create Roles", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(1000);

    // Visit Create form
    cy.contains("General").trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Roles")
      .trigger("mouseover").click({ force: true });
    cy.get(".justify-between > .flex > div > .MuiButtonBase-root").click({force: true,});

    // Fill form
    cy.get('[name="title"]').type(randomRoleName);
    cy.get('[name="secondaryTitle"]').type(randomArabicName)

    // Enter valid Description
    cy.get('.MuiInputBase-root > [name="description"]')
      .clear().type(randomValidDescription);

    // Submit form
    cy.contains('button',/SUBMIT/i).click();
    cy.wait(1000)

    // ============================ Edit ============================== //

    cy.get('.list-page-filter-item > .MuiInputBase-root').type(randomRoleName);
    cy.contains(/SUBMIT/i).click(); // Click on submit button for search
    cy.get('tbody tr').eq(0).find('td').eq(0) .click({ multiple: true,force: true });

    // Update form
    cy.get('[name="secondaryTitle"]').clear().type("randomArabicName")

    // Submit form
    cy.contains('button',/Update/i).click();
    cy.wait(800)
    cy.contains('Role updated successfully')
    cy.contains('button',/back/i).click();

    // ========================== Status change & Delete method =========================== //
     
    cy.get('.list-page-filter-item > .MuiInputBase-root').type(randomRoleName)
    cy.contains(/SUBMIT/i).click() // Click on submit button for search

    cy.contains(/active/i) .click({ multiple: true,force: true })
     cy.get('.MuiDialogActions-root > .MuiButton-contained') .click({ multiple: true,force: true })
     cy.contains('Status changed successfully')

     cy.contains(/inactive/i) .click({ multiple: true,force: true });
     cy.get('.MuiDialogActions-root > .MuiButton-contained') .click({ multiple: true,force: true })
     cy.contains('Status changed successfully')

    cy.get(":nth-child(1) > .MuiTableCell-paddingNone > .MuiBox-root > #long-button",).click({ force: true });
    cy.contains("Delete").click({ force: true })
    cy.wait(800)
    cy.get(".MuiDialogActions-root > .MuiButton-contained").click({force: true,});
    cy.contains('Role deleted successfully')
  });
  });
 
