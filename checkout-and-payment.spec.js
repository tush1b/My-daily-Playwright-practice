import {test,expect} from "@playwright/test"
const fs = require('fs');

test("Checkout and Payment",async({page})=>{
 
    // User jas at least one product in the cart
    await page.goto("http://localhost:3000/store/login");
    await page.getByTestId("login-email").fill("pushkarbitoo@gmail.com");
    await page.getByTestId("login-password").fill("Apple123");
    await page.getByTestId("login-submit-btn").click();

    // Go to cart - Cart will display the selected items
    await page.getByTestId("store-nav-cart").click();
    await  page.waitForTimeout(1000);

   // Click proceed to checkout - Checkout button opens
   await page.getByTestId("proceed-to-checkout-btn").click();
   await page.waitForTimeout(1000);

   // Entering the shipping details - Shipping details accepted
   await page.getByTestId("ship-address1").fill("House Number 88");
   await page.getByTestId("ship-address2").fill("Kunwar Singh Colony");
   await page.getByTestId("ship-city").fill("Ranchi");
   await page.getByTestId("ship-state").fill("Jharkhand");
   await page.getByTestId("ship-zip").fill("834002");
   await page.getByTestId("ship-country").selectOption("India");
   await page.waitForTimeout(1000);
   
   // Select payment method and enter payment details - Payment method selected
   await page.getByTestId("card-name").fill("Tushar Mahli");
   await page.getByTestId("card-number").fill("3344556677889900");
   await page.getByTestId("card-expiry").fill("11/45");
   await page.getByTestId("card-cvv").fill("123");
   await page.getByTestId("place-order-btn").click();
   await page.waitForTimeout(1000);

   // Click on Place Order button - Order confirmation page with order ID displayed
   await expect(page.getByTestId("confirm-title")).toHaveText("Order Placed Successfully!");
   const orderID = await page.getByTestId("confirm-order-num").textContent();
   console.log(orderID);
   fs.writeFileSync('order.txt',orderID);

   // Click on continue shopping button
   await page.getByTestId("continue-shopping-btn").click();


   // Logout from portal - user should get logged out
    await page.getByTestId("store-nav-profile-btn").click();
    await page.getByTestId("dd-logout").click();


})