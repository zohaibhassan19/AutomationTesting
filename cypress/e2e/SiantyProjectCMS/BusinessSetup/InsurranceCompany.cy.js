describe("Business", () => {

  // Creating Random data
  const randomInsuranceCompany = `Insurancecmp${Array.from({ length: 3 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("")}`;
  const randomArabicTitle = Array.from({ length: 6 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28)),).join("");
  const randomArabicTitle1 = Array.from({ length: 6 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28)),).join("");
  const randomEmail = `${Array.from({ length: 3 }, () => String.fromCharCode(97 + Math.floor(Math.random() * 26))).join("")}@example.com`;
  const randomInsuranceUserName = `user_${Array.from({ length: 3 }, () => String.fromCharCode(97 + Math.floor(Math.random() * 26))).join("")}`;
  const randomTradeNumber = Math.floor(Math.random() * 9000000000 + 1000000000,).toString();

  it("Create Insurance Company", () => {
    // Call login Function
    cy.loginCMS();

    // Visit Create form
    cy.contains("Business Setup").trigger("mouseover").click({ force: true });
    cy.contains(".MuiListItemButton-root", "Insurance Companies")
      .trigger("mouseover").click({ force: true }); //
    cy.get(".flex > div > .MuiButtonBase-root").click({ force: true });

    // fill form
    cy.get('[name="title"]').type(randomInsuranceCompany);
    cy.get('[name="secondaryTitle"]').type(randomArabicTitle);
    cy.get('[name="email"]').type(randomEmail);
    cy.get('[name="tradeLicenseNumber"]').type(randomTradeNumber);
    cy.get('[name="insuranceUserRequest.name"]').type(randomInsuranceUserName);

    // Open dropdown
    cy.contains("Price List *")
      .closest(".commonSelect").find("input").first().click();
    cy.get('[class*="-option"]').eq(0).click();

    // Open dropdown
    cy.contains("Role *")
      .closest(".commonSelect").find("input").first().click();
    cy.get('[class*="-option"]').eq(0).click();

    // Selecting Date Of Incorporation
    // Open the calendar
    cy.contains("Date Of Incorporation *")
      .parent().siblings().find('button[aria-label="Choose date"]').click();

    // Select today's date from the calendar popup
    cy.get(".MuiPickersDay-today").click();

    // Submit form
    cy.contains(/submit/i).click();
    
    // Edit Form
    cy.get('.list-page-filter-item > .MuiInputBase-root').type(randomInsuranceCompany);
    cy.contains(/SUBMIT/i).click() // Click on submit button for search
    cy.get('.MuiTableBody-root > :nth-child(1) > :nth-child(2)') .click({ multiple: true,force: true });
    cy.get('[name="secondaryTitle"]').type(randomArabicTitle1);
    cy.contains(/update/i).click();

   // =============== Status change & Delete method ========================= //
    
    cy.get('.list-page-filter-item > .MuiInputBase-root').type(randomInsuranceCompany);
    cy.contains(/SUBMIT/i).click() // Click on submit button for search 

     cy.contains(/active/i) .click({ multiple: true,force: true });
     cy.get('.MuiDialogActions-root > .MuiButton-contained') .click({ multiple: true,force: true });
     cy.contains('Status changed successfully')

     cy.contains(/inactive/i) .click({ multiple: true,force: true });
     cy.get('.MuiDialogActions-root > .MuiButton-contained') .click({ multiple: true,force: true });
     cy.contains('Status changed successfully')

    cy.get(":nth-child(1) > .MuiTableCell-paddingNone > .MuiBox-root > #long-button",).click({ force: true });
    cy.contains("Delete").click({ force: true });
    cy.get('.MuiDialogActions-root > .MuiButton-contained').click({ force: true });
    cy.contains(/Insurance Company deleted successfully/i)
});
})
