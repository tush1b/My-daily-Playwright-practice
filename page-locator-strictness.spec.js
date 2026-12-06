import {expect,test} from '@playwright/test';

test('Page locators strictiness',async({page}) =>{
await page.goto('http://localhost:3000/')
await page.getByText("Register Page").first().click();

// By ID
await page.locator("#full-name").fill("RCV Academy");

// By name
await page.locator('[name="email"]').fill("RCVacademy@rcvacademy.com");

// By attribute
await page.locator('[type="tel"]').fill("9955919325");

// By classname
await page.locator('.form-control').count();

await page.locator('[class="gender-radio"]').count();

// By tag name
await page.locator('input').count();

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

