describe("Inventory", () => {

  it("Create Stock Transfer", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(400);

    // Visit Create form
    cy.contains("Inventory").trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Stock Transfers").trigger("mouseover").click({ force: true });
    cy.get(".justify-between > .flex > div > .MuiButtonBase-root").click({force: true});

    // Fill form
    cy.contains("From Station *")
      .closest(".commonSelect").find("input").first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.contains("From Store *")
      .closest(".commonSelect").find("input").first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.contains(/To Station */i)
      .closest(".commonSelect").find("input").first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.contains("To Store *")
      .closest(".commonSelect").find("input").first().click({ force: true });
    cy.get('[class*="-option"]').eq(1).click({ force: true });

    // Stock Transfer items
    cy.get('.bg-white > .MuiGrid-root > .gap-2 > .MuiButtonBase-root') .click({ force: true });
    cy.get('[name="stockTransferItem.0.itemName"]')
      .closest(".commonSelect").find("input").first().click({ force: true });
    cy.get('[class*="-option"]').eq(4).click({ force: true });

    
    cy.get('[name="remark"]') .type('Test')

    // Submit form
    cy.contains('button', /Save/i).click({ force: true });
    cy.contains(/Stock Transfer saved successfully/i)
})
})