describe("Suppliers", () => {
  // Creating Random data
  const randomRef = `REF-${Math.random().toString(36).substring(2, 5)}`;

  it("Create Debit Note", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(400);

    // Visit Create form
    cy.contains("Suppliers").trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Debit Notes")
      .trigger("mouseover")
      .click({ force: true });
    cy.get(".justify-between > .flex > div > .MuiButtonBase-root").click({
      force: true,
    });

    // Fill form

    cy.contains("Supplier Bills *")
      .closest(".commonSelect")
      .find("input")
      .first()
      .click({ force: true });
    cy.get('[class*="-option"]',{timeout:20000}).eq(5).click({ force: true });
    cy.wait(2000)
    cy.get('[name="referenceNumber"]').type(randomRef);

    // Submit Form
    cy.contains(/Save/i).click();  // Click on submit button for search 
    cy.wait(500);
    cy.get(".hide-on-print > .flex > .primary").scrollIntoView().click();
    cy.contains(/ok/i).click({ force: true });
    cy.wait(1000)
    cy.contains(/Back/i).click({ force: true });
    cy.wait(500)
    // Search
      cy.get('tbody tr').eq(0).find('td').eq(0).invoke('text').then((text) => {
  cy.get('input[placeholder="Debit Note Number"]').type(text);
  cy.contains('button', /Submit/i).click({ force: true });

  cy.contains('td', text.trim()).should('be.visible').invoke('css', 'background-color', 'yellow');;
})
  });
});
