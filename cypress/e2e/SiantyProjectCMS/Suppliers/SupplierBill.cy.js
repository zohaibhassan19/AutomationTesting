describe("Suppliers", () => {
  // Creating Random data
  const randomRef = `REF-${Math.random().toString(36).substring(2, 5)}`;

  it("Create Bill with Purchase order", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(400);

    // Visit Create form
    cy.contains("Suppliers").trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Bills")
      .trigger("mouseover")
      .click({ force: true });
    cy.get(".justify-between > .flex > div > .MuiButtonBase-root").click({
      force: true,
    });

    // Fill form
    cy.contains("Suppliers *")
      .closest(".commonSelect")
      .find("input")
      .first()
      .click({ force: true });
    cy.get('[class*="-option"]').eq(1).click({ force: true });
    cy.contains("Stores *")
      .closest(".commonSelect")
      .find("input")
      .first()
      .click({ force: true });
    cy.get('[class*="-option"]').eq(1).click({ force: true });
    cy.get('[name="referenceNumber"]').clear().type(randomRef);

    // Parts Fields
    cy.contains(/add more items/i).click({ multiple: true, force: true });

    cy.get('[name="purchaseInvoiceItem.0.itemName"]').closest(".commonSelect").find("input")
      .first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.get('[name="purchaseInvoiceItem.0.quantity"]').type(5);
    cy.get('[name="purchaseInvoiceItem.0.unitPrice"]').type(0.1);
    cy.get('[name="purchaseInvoiceItem.0.discount"]').type(5);

    // Submit Form
    cy.contains(/Save/i).click();  // Click on submit button for search 
     cy.wait(1000)
     cy.contains(/authorize/i).click({ force: true });  // Click on submit button for search
     cy.wait(400)
     cy.contains(/create/i).click({ force: true })
     cy.contains(/Supplier Bill authorized successfully/i)
     cy.wait(400)
     cy.contains(/back/i).click({ force: true })

     // Verify search
     cy.get('tbody tr').eq(0).find('td').eq(0).invoke('text').then((text) => {
        cy.get('input[placeholder="Bill Number"]').type(text);
        cy.contains('button', /Submit/i).click({ force: true });

        cy.contains('td', text.trim()).should('be.visible').invoke('css', 'background-color', 'yellow');
  });
})
});
