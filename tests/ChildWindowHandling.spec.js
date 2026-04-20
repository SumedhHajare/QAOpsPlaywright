const{test, expect} = require('@playwright/test');
// test('Second Playwright test', async ({page})=>{
test('Child Window Handling', async({browser})=>{

const context = await browser.newContext();
const page = await context.newPage();
await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
const documentLink = page.locator("[href*='documents-request']");
const userName = page.locator("#username");
const passward = page.locator("#password");
const signIn = page.locator("#signInBtn");
const [newPage ] = await Promise.all(
    [
context.waitForEvent('page'),
await documentLink.click()
])

const text = await newPage.locator(".red").textContent();
console.log("The text is: "+text);
const text1 = text.split("at")[1].trim().split("with")[0].trim().split("@")[1];
console.log(text1);
await userName.fill(text1);
console.log(await userName.inputValue())
await passward.fill("learning");
await signIn.click();
// await page.pause();
});