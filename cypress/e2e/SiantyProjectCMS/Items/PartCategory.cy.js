describe("Items", () => {


  it("Part Category", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(400);
    // Visit Create form
    cy.contains("Items").trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Part's Category")
      .trigger("mouseover")
      .click({ force: true });

    cy.get('input[placeholder="Title"]').type("Engine oil");
    cy.contains(/SUBMIT/i).click(); // Click on submit button for search
    cy.contains(/engine oil/i)

  })
})