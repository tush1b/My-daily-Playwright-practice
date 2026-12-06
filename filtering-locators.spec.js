import {expect,test} from '@playwright/test';

test('Filtering locators',async({page}) =>{
await page.goto('http://localhost:3000/')
//  await page.getByRole("listitem").filter({hasText:"Tooltips"}).click();
// console.log(await page.getByRole("listitem").filter({hasNotText:"Tooltips"}).count());

await page.getByRole("listitem").filter({has:page.getByText("Radio Buttons")}).click();


})

