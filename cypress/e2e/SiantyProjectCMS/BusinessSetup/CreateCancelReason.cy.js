describe("Business", () => {

  // Creating Random data
  const randomTitle = Array.from({ length: 6 }, () =>String.fromCharCode(65 + Math.floor(Math.random() * 26)),).join("");
  const randomArabicTitle = Array.from({ length: 6 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28)),).join("");
  const randomArabicTitle1 = Array.from({ length: 3 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28)),).join("");



  it("Create Cancel-Reason", () => {
    // Call login Function
    cy.loginCMS();

    // Visit Create form
    cy.contains("Business Setup").trigger("mouseover").click({ force: true });
    cy.contains(".MuiListItemButton-root", "Cancellation Reasons")
      .trigger("mouseover").click({ force: true }); //
    cy.get(".flex > div > .MuiButtonBase-root").click({ force: true });

    // fill form
    cy.get('[name="title"]').type(randomTitle);
    cy.get('[name="secondaryTitle"]').type(randomArabicTitle);

    // Clear field and enter valid description
    cy.get('.MuiInputBase-root > [name="description"]')
      .clear().type("Automation Script");
    cy.contains(/submit/i).click({ force: true });

    cy.get('input[placeholder*="Title"]').type(randomTitle)
cy.contains('button', /submit/i).as('submitBtn')
cy.get('@submitBtn').click()
 // ==================================== Edit ========================================== //

    cy.get('.MuiTableBody-root > :nth-child(1) > :nth-child(2)') .click({ multiple: true,force: true });

    // Fill for for update
     cy.get('[name="secondaryTitle"]').clear().type(randomArabicTitle1);
      cy.get('.MuiInputBase-root > [name="description"]')
      .clear().type("Update Script ");
     cy.contains(/update/i).click({ force: true });
    

// =================== Status change & Delete method ===================== //
     cy.get('input[placeholder*="Title"]').clear().type(randomTitle)
      cy.contains('button', /submit/i).click()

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
