describe("Stations", () => {
  // Creating Random data
  const randomName = `Group${Array.from({ length: 3 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("")}`;
  const randomArabicName = Array.from({ length: 6 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28))).join('');
  const UpdatedName = `Group${Array.from({ length: 3 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("")}`;
  const UpdatedArabicName = Array.from({ length: 6 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28))).join('');

  it("Create Bay", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(400);

    // Visit Create form
    cy.get('[aria-label="Stations"]').trigger("mouseover").click({ force: true });
    cy.contains(".MuiListItemButton-root", "Bays",{timeout:1500}).trigger("mouseover").click({ force: true });
     cy.get(".justify-between > .flex > div > .MuiButtonBase-root").click({   force: true});

    // Fill form
    cy.get('[name="title"]') .type(randomName)
    cy.get('[name="secondaryTitle"]') .type(randomArabicName)
    
    cy.contains("Station *") .closest(".commonSelect") .find("input") .first() .click({ force: true });
    cy.get('[class*="-option"]') .eq(1) .click({ force: true });
    // Submit form
     cy.contains('button', /Submit/i).click({ force: true });
    // ======================== Edit Bay ================================= //
    
    cy.get('input[placeholder="Title"]',{timeout:20000}).type(randomName);
     cy.contains('button', /Submit/i).click({ force: true });
     cy.get('.MuiTableBody-root > :nth-child(1) > :nth-child(2)') .click({ multiple: true,force: true });

     // Fill form
    cy.get('[name="title"]').clear({ force: true }).wait(400) .type(UpdatedName)
    cy.get('[name="secondaryTitle"]').clear() .type(UpdatedArabicName)
    
    cy.contains("Station *") .closest(".commonSelect") .find("input") .first() .click({ force: true });
    cy.get('[class*="-option"]') .eq(0) .click({ force: true });
    // Submit form
     cy.contains('button', /update/i).click({ force: true });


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
  })
})