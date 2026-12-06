import {expect,test} from '@playwright/test';

test('Page locators',async({page}) =>{
await page.goto('http://localhost:3000/')
await page.getByText("Register Page").first().click();

// By ID
await page.locator("#full-name").fill("RCV Academy");

// By name
await page.locator('[name="email"]').fill("RCVacademy@rcvacademy.com");

// By attribute
await page.locator('[type="tel"]').fill("RCVacademy@rcvacademy.com");

// By classname
await page.locator('.form-control').fill("RCVacademy@rcvacademy.com");

await page.locator('[class="gender-radio"]').click();

// By tag name
await page.locator('input').fill("rcvacademy");

// Combine multiple locators
await page.locator('input[aria-label="Password"][data-testid="reg-password-input"]').fill("rcvacademy");

// Partial Text match
await page.locator(':text("Subscribe")').click();

// Full text match
await page.locator(':text-is("Subscribe to newsletter")').click();

// By Xpath
await page.locator('//*[@id="confirm-password"]').fill("rcvacademy");

// By Css Selector
await page.locator('#terms').click();



})

