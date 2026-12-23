import {test,expect} from "@playwright/test"

test("Product search and add to cart",async({page})=>{
    // Login with valid credentials, Login is successful
    await page.goto("http://localhost:3000/store/login");
    await page.locator("#login-email").fill("tusharmahli007@gmail.com");
    await page.locator("#login-password").fill("Raneso123@");
    await page.locator("#login-submit-btn").click();

    // Enter Product name "Laptops" in search bar - Search bar accepts input
    await page.locator("#store-search-input").fill("Laptops");

    //Click search icon - relevant icons displayed
    await page.locator("#store-search-btn").click();

    // Validate only searched only category products are displayed - Only matching category products are returned
    const productCategory = page.locator(".product-category");
    for(const category of await productCategory.all()){
        await expect(category).toHaveText("Laptops");
    }
    
    // Select first product from searched item - Product details page opens
    await page.locator(".product-name").first().click();

    // Click on Add to Cart button - Product should get added to cart
    await page.locator("#detail-add-cart-btn").click();
    await page.waitForTimeout(1000);
    expect(await page.locator("#cart-badge")).toHaveText("4");
    await page.waitForTimeout(1000);

    // Logout from the portal - User should get logged out
       await page.locator("#store-nav-profile-btn").click();
       await page.waitForTimeout(1000);
       await page.getByTestId("dd-logout").click();
       await page.waitForTimeout(1000);

})