describe("Vehicles", () => {

   // Creating Random data
  const randomName = `Make${Array.from({ length: 3 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("")}`;
  const randomArabicName = Array.from({ length: 6 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28)),).join("");

  it("Create Model", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(1000);

    // Visit Create form
    cy.contains("Vehicles",{timeout:2000}).trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Models",{timeout:2000})
      .trigger("mouseover")
      .click({ force: true });
    cy.get(".justify-between > .flex > div > .MuiButtonBase-root").click({
      force: true,
    });

    // Fill form

    // Make dropdown
    cy.contains("Make *")
      .closest(".commonSelect")
      .find("input")
      .first()
      .click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });
    cy.get('[name="title"]').type(randomName);
    cy.get('[name="secondaryTitle"]').type(randomArabicName);

    // Submit Form
    cy.contains(/SUBMIT/i).click(); // Click on submit button for search

    // --------------------- Search / status / delete feature ---------------------- //

    cy.get('input[placeholder="Title"]').type(randomName);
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

  })
})
