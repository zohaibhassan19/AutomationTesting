describe("Suppliers", () => {
  // Creating Random data
  const randomRef = `REF-${Math.random().toString(36).substring(2, 5)}`;

  it("Supplier Payment", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(400);

    // Visit Create form
    cy.contains("Suppliers").trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Supplier Payments")
      .trigger("mouseover")
      .click({ force: true });
    cy.get(".justify-between > .flex > div > .MuiButtonBase-root").click({
      force: true,
    });

    // Fill form

    cy.contains("Suppliers *").closest(".commonSelect").find("input")
      .first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.contains("Account *").closest(".commonSelect").find("input")
      .first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.contains("Payment Mode *").closest(".commonSelect").find("input")
      .first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.contains("Adjustment Type *").closest(".commonSelect").find("input")
      .first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.get('[name="amount"]').type(100);
    cy.get('[name="referenceNumber"]').type(randomRef);

    // Submit form
    cy.contains(/Save/i).click({ force: true });
    cy.contains(/Supplier Payment created successfully/i)
    cy.wait(900)
    cy.contains(/back/i).click({ force: true });

    // Verify search
    cy.wait(500)
    cy.get('tbody tr').eq(0).find('td').eq(0).invoke('text').then((text) => {
      cy.get('input[placeholder="Payment Number"]').type(text);
      cy.contains('button', /Submit/i).click({ force: true });

    cy.contains('td', text.trim()).should('be.visible').invoke('css', 'background-color', 'yellow');

    })
  });
});
