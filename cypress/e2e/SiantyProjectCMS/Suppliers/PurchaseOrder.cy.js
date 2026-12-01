describe("Suppliers", () => {
  // Creating Random data
  const length = Math.floor(Math.random() * 13) + 5; // 5 to 17
  const min = Math.pow(10, length - 1);
  const max = Math.pow(10, length) - 1;
  const phoneNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  const randomRef = `REF-${Math.random().toString(36).substring(2, 5)}`;
  const randomRef1 = `RE-${Math.random().toString(36).substring(2, 5)}`;

  it("Create Purchase Order", () => {
    // Call login Function
    cy.loginCMS();
    cy.wait(400);

    // Visit Create form
    cy.contains("Suppliers").trigger("mouseover").click({ force: true });

    cy.contains(".MuiListItemButton-root", "Purchase Orders").trigger("mouseover").click({ force: true });
    cy.get(".justify-between > .flex > div > .MuiButtonBase-root").click({force: true});

    // Fill form

    cy.get('[name="phone"]').type(phoneNumber);
    cy.get('[name="address"]').type("ola");
    cy.get('[name="terms"]').type("no terms");
    cy.get('[name="comments"]').type("no terms");
    cy.get('[name="poMemo"]').type("no terms");
    cy.get(".PrivateSwitchBase-input").check();

    // Dropdown Fields
    cy.contains("Suppliers *").closest(".commonSelect").find("input")
      .first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.contains("Priority *").closest(".commonSelect").find("input")
      .first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.contains("Stores *").closest(".commonSelect").find("input")
      .first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.contains("Tax Procedures *").closest(".commonSelect").find("input")
      .first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    // Parts Fields
    cy.contains(/add more items/i).click({ force: true });

    cy.get('[name="purchaseOrderItems.0.itemName"]').closest(".commonSelect").find("input")
      .first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.get('[name="purchaseOrderItems.0.quantity"]').type(5);
    cy.get('[name="purchaseOrderItems.0.unitPrice"]').type(0.5);
    cy.get('[name="purchaseOrderItems.0.discount"]').type(5);

    // Additional Service Fields
    cy.get('button:contains("Add More Items")').last().click({ force: true });


    cy.get('[name="purchaseOrderSvc.0.serviceName"]').closest(".commonSelect").find("input")
      .first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.get('[name="purchaseOrderSvc.0.quantity"]').type(5);
    cy.get('[name="purchaseOrderSvc.0.unitPrice"]').type(0.8);
    cy.get('[name="purchaseOrderSvc.0.discount"]').type(5);

    // Date fields
    cy.get(":nth-child(2) > :nth-child(1) > :nth-child(2) > .MuiStack-root > .MuiFormControl-root > .MuiInputBase-root > .MuiInputAdornment-root > .MuiButtonBase-root",).click();
    cy.get(".MuiPickersDay-today").click({ multiple: true, force: true });

    cy.get( ":nth-child(4) > :nth-child(1) > :nth-child(2) > .MuiStack-root > .MuiFormControl-root > .MuiInputBase-root > .MuiInputAdornment-root > .MuiButtonBase-root",).click();
    cy.get(".MuiPickersDay-today").click({ multiple: true, force: true });

    // Submit Form
    cy.contains(/submit/i).click({ force: true });

    // Authorize PO
    cy.contains(/authorize/i).click({ force: true });
    cy.sign("canvas");
    cy.contains("OK").click({ force: true });

    // ====================================================================== //

    // Save purchase Bill
    cy.get('[name="referenceNumber"]').type(randomRef);
    cy.contains(/save/i).click({ force: true });
    cy.wait(600);

    // Authorize Bill
    cy.contains(/authorize/i).click({ force: true });
    cy.contains(/ok/i).click({ force: true });

    // ========================================================== //

    // Supplier payment
    cy.wait(600);
    cy.get('[name="referenceNumber"]').clear().type(randomRef1);

    cy.contains("Account *").closest(".commonSelect").find("input")
      .first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    cy.contains("Payment Mode *").closest(".commonSelect").find("input")
      .first().click({ force: true });
    cy.get('[class*="-option"]').eq(0).click({ force: true });

    // Save payment
    cy.get(".hide-on-print > .flex > .primary").click({ force: true });

    // ================================================================= //

    // Stock receive
    cy.contains(/save as received/i).click({ force: true });
    // Confirm Stock receive
    cy.contains(/confirm/i).click({ force: true });
    cy.wait(500);
    cy.contains(/ok/i).click({ force: true });

    // Goto listing
    cy.wait(500)
    cy.contains(/back to list/i).click({ force: true });

     // =============== Search ======================== //

  cy.get('tbody tr').eq(0).find('td').eq(0).invoke('text').then((text) => {
  cy.get('input[placeholder="Purchase Order Number"]').type(text);
  cy.contains('button', /Submit/i).click({ force: true });

  cy.contains('td', text.trim()).should('be.visible').invoke('css', 'background-color', 'yellow');;
      })
  });
});

