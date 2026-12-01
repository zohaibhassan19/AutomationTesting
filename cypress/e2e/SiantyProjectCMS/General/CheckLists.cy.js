describe("General", () => {

  // Creating Random data
  const randomChecklist = `Checklist-${Array.from({ length: 3 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("")}`;
  const Checklistitemname = `Checklist-${Array.from({ length: 3 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("")}`;

  it("Create Checklist", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(1000);

    // Visit Create form
    cy.contains("General").trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Checklists")
      .trigger("mouseover").click({ force: true });
    cy.get(".justify-between > .flex > div > .MuiButtonBase-root").click({force: true});

    // Fill form
    cy.get('[name="title"]').type(randomChecklist);

    cy.get('[name="items.0.title"]').type(Checklistitemname)
      // Open dropdown
    cy.contains("Type *")
      .closest(".commonSelect").find("input").first().click();
    cy.get('[class*="-option"]').eq(0).click();
    cy.get('[name="items.0.options.0"]') .type('ABC')
    
    // Add another checklist item
   cy.get('[data-testid="AddIcon"]').closest('button').click({ force: true })
      // Open dropdown
      cy.get('[name="items.1.title"]') .type('DEF')
    cy.get('[name="items.1.type"]').closest('.commonSelect').find('input[role="combobox"]').click({ force: true });
    cy.get('[class*="-option"]').eq(3).click();
    // Submit form
    cy.contains('button',/SUBMIT/i).click();

    // ============================ Edit ============================== //

    cy.get('.list-page-filter-item > .MuiInputBase-root').type(randomChecklist);
    cy.contains(/SUBMIT/i).click(); // Click on submit button for search
    cy.get('tbody tr').eq(0).find('td').eq(0) .click({ multiple: true,force: true });
    
    // cy.get('[name="items.0.options.01"]',{ timeout : 20000 }).clear().type("Checklist1")
    cy.get(':nth-child(4) > .MuiGrid-grid-md-4 > .MuiIconButton-colorError') .click({ multiple: true,force: true });
    cy.contains(/yes/i).click()
    cy.contains(/Checklist Item deleted successfully/i).click()
    cy.wait(1000)
    cy.contains(/update/i).click()
    cy.contains(/Checklist updated successfully/i)
    cy.wait(600)
    cy.contains(/back/i).click()

    // ============================= Search checklist / status change / delete =========================//

    cy.get('.list-page-filter-item > .MuiInputBase-root').type(randomChecklist);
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
