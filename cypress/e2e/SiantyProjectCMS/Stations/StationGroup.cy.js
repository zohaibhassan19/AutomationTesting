describe("Stations", () => {
  // Creating Random data
  const randomName = `Group-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
  const randomArabicName = Array.from({ length: 6 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28))).join("");
  const UpdatedName = `Group-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
  const UpdatedArabicName = Array.from({ length: 6 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28))).join("");

  it("Create Station Group", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(400);

    // Visit Create form
    cy.get('[aria-label="Stations"]').trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Station's Group",{timeout:2000})
      .trigger("mouseover")
      .click({ force: true });
    cy.get(".justify-between > .flex > div > .MuiButtonBase-root").click({force: true,});

    // Fill form
    cy.get('[name="title"]').type(randomName);
    cy.get('[name="secondaryTitle"]').type(randomArabicName);

    // Submit form
    cy.contains('button', /Submit/i).click({ force: true });

    // ======================== Edit Station Group ================================= //

    cy.get('input[placeholder="Title"]', { timeout: 20000 })
      .clear({ force: true }).type(randomName);
    cy.contains('button', /Submit/i).click({ force: true }); 
     cy.get('.MuiTableBody-root > .MuiTableRow-root > :nth-child(1)') .click({ multiple: true,force: true });

     // Fill form
    cy.get('[name="title"]').clear({ force: true });
    cy.wait(800);
    cy.get('[name="title"]').type(UpdatedName, { force: true });
    cy.get('[name="secondaryTitle"]') .clear() .type(UpdatedArabicName);

    // Submit form
    cy.contains('button', /update/i).click({ force: true });
      cy.get('[aria-label="Stations"]').trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Station's Group")
      .trigger("mouseover")
      .click({ force: true });
   // =============== Status change & Delete method ========================= //
    
    cy.wait(1000)
    cy.get('input[placeholder="Title"]', { timeout: 20000 })
      .clear({ force: true }).type(UpdatedName, { force: true });
    cy.contains('button', /Submit/i).click({ force: true });
    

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
