import {test,expect} from "@playwright/test";

test("Order history and tracking",async({page})=>{

    // Login to eCommerce portal -  Login should be successful
    await page.goto("http://localhost:3000/store/login");
    await page.getByTestId("login-email").fill("pushkarbitoo@gmail.com");
    await page.getByTestId("login-password").fill("Apple123");
    await page.getByTestId("login-submit-btn").click();

    // Click on Orders - "My orders" page opens
    await page.getByTestId("store-nav-orders").click();

    // Click on view details on order that that has been placed by user - Order details are displayed
    const fs = require('fs');
    const ord = fs.readFileSync("order.txt","utf8");
    const orderID = ord.trim();
    const orderCard = page.locator(".order-card");
    await orderCard.filter({hasText : orderID}).getByRole("link").click();

    //Verify order tracking displays "Processing" - Tracking information is displayed
    await expect(page.getByTestId("order-detail-status")).toHaveText("processing");
    await expect(page.getByTestId("order-detail-heading")).toHaveText(orderID);

    // Logout from the portal
    await page.getByTestId("store-nav-profile-btn").click();
    await page.getByTestId("dd-logout").click();

})