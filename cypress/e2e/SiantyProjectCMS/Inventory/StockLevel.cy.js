describe("Inventory", () => {

  it("Stock Level", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(400);

    // Visit Create form
    cy.contains("Inventory").trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Stock Level").trigger("mouseover").click({ force: true });
    cy.contains(/part sale price/i)

    // search 
    // cy.get('input[placeholder="Name"]'.type(''))
  })
})