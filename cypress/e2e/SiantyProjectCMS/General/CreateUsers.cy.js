describe("General", () => {

  // Creating Random data
  const randomNumber = Math.floor(Math.random() * 9000000000 + 1000000000,).toString();
  const randomArabicName = Array.from({ length: 6 }, () =>String.fromCharCode(0x0621 + Math.floor(Math.random() * 28)),).join("");
  const randomEmail = `${Array.from({ length: 8 }, () => String.fromCharCode(97 + Math.floor(Math.random() * 26))).join("")}@email.com`;
  const randomName = `User${Array.from({ length: 4 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("")}`;
  const randompassword = Array.from(
    { length: 9 },
    () =>
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()"[
        Math.floor(Math.random() * 72)
      ],
  ).join("");

  it("Create Users", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(1000);

    // Visit Create form
    cy.contains("General").trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Users")
      .trigger("mouseover").click({ force: true });
      
    cy.get(".justify-between > .flex > div > .MuiButtonBase-root").click({force: true,});

    // Fill form
    cy.get('[name="name"]').type(randomName);
    cy.get('[name="secondaryName"]').type(randomArabicName);
    cy.get('[name="username"]').type(randomEmail);
    cy.get('[name="password"]').type(randompassword);
    cy.get('[name="confirmPassword"]').type(randompassword);
    cy.get('[name="phone"]').type(randomNumber);
    cy.get(":nth-child(9) > .MuiFormControl-root > .MuiInputBase-root").type("random address");

    // Open Dropdown

    cy.contains("User's Type *")
      .closest(".commonSelect").find("input").first().click();
    
    cy.get('[class*="-option"]').eq(0).click();

    cy.contains("Station *")
      .closest(".commonSelect").find("input").first().click();
    
    cy.get('[class*="-option"]').eq(1).click();

    // Submit form
    cy.get(".formSubmitBtn > .MuiButtonBase-root").click();

    // =============== Status change & Delete method ========================= //
    
    cy.get('input[placeholder="Name"]').clear({ force: true }).type(randomName);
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

     // =================== Check by changing filters to verify search ========================== //

     cy.get('#demo-multiple-checkbox').click({ force: true });
     // Click Email
     cy.get('li[data-value="userName"]').click({ force: true });
   
      cy.get('input[placeholder="Name"]').clear({ force: true })
      cy.get('input[placeholder="Email"]').type("Shehzad.admjfj4@email.com", { force: true });
      cy.contains(/SUBMIT/i).click({ force: true }); // Click on submit button for search
      cy.contains(/test/i,{ timeout: 2000 })
    
  });
});


