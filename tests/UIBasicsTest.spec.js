const {test, expect} = require('@playwright/test');
// const { use } = require('react');
test('@Web First Playwrite Test', async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator("input#username");
    const password = page.locator("[name='password']");
    const signIn = page.locator("#signInBtn");
    const cardTitle = page.locator(".card-body a");
    const documentLink = page.locator("[href*='documents-request']");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    // await userName.fill("learning");
    // await password.fill("Access@12");
    // await signIn.click();
    // console.log(await page.locator("[style*='block']").textContent());
    // console.log(await expect(page.locator("[style*='block']")).toContainText("Incorrect"));
    // await userName.fill("");
    await userName.fill('RahulShetty')
    await password.fill("learning");
    const dropdown = page.locator('select.form-control');
    await dropdown.selectOption("consult");
    await page.locator("span.checkmark").last().click();
    await page.locator("#okayBtn").click();
    await expect(page.locator("span.checkmark").last()).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    await expect(documentLink).toHaveAttribute("class","blinkingText");
    await signIn.click();
    console.log(await cardTitle.textContent());
    console.log(await cardTitle.nth(0).textContent());
    console.log(await cardTitle.first().textContent());
    console.log(await cardTitle.last().textContent());
    const allList = await cardTitle.allTextContents();
    console.log(allList);


});
test('Second Playwright test', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    console.log(await page.title());
    const userEmail = "play23wright@gmail.com";
    const userName =  page.locator("#userEmail");
    const passward =  page.locator("#userPassword");
    const signIn   =  page.locator("#login");
    const product = page.locator(".card-body");
    const productName = "ZARA COAT 3";
    const cart = page.locator("[routerlink*='cart']");

    await userName.fill(userEmail);
    await passward.fill("CamelTower@12");
    await signIn.click();
    await page.waitForLoadState("networkidle");
    await page.locator(".card-body b").first().waitFor();
    const titles = await product.locator("b").allTextContents();
    console.log(titles);
    const count = await product.locator("b").count();
    for(let i=0;i<count;i++){
        if(await product.nth(i).locator("b").textContent()==productName){
            await product.nth(i).locator("text= Add to Cart").click();
            break;
        }
    }
    await cart.click();
    await page.locator("div li").first().waitFor();
    const booleanValue = await page.locator("h3:has-text('Zara Coat 3')").isVisible();
    console.log(booleanValue);
     expect(booleanValue).toBeTruthy();
     await page.locator("text=Checkout").click();

    //  const EmailDisplayed = await page.locator(".user__name label").textContent();
    // console.log(EmailDisplayed);
    expect(page.locator(".user__name label")).toHaveText(userEmail);
    //  expect(userEmail===EmailDisplayed);
     await page.locator("[placeholder*='Country']").pressSequentially("Ind",{delay:150});
     const dropdown = page.locator(".ta-results");
     await dropdown.waitFor();
     const optionsCount = await dropdown.locator("button").count();
     for(let i=0;i<optionsCount;i++){
       const optionsText = await dropdown.locator("button").nth(i).textContent();
       if(optionsText===" India"){
            await dropdown.locator("button").nth(i).click();
            break;
       }
     }
     await page.locator(".action__submit").click();
     const thankYouText = await page.locator(".hero-primary").textContent();
     expect(thankYouText.includes("Thankyou for the order."));
     expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
     const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
     console.log("OrderId:- "+orderId);
     await page.locator("label[routerlink*='myorders']").click();
     await page.locator("tbody").waitFor();
    const row = page.locator("tbody tr");
    for(let i=0;i<await row.count();i++){
       const rowOrderId = await row.nth(i).locator("th").textContent();
       
       if(orderId.includes(rowOrderId)){
        console.log(rowOrderId);
        row.nth(i).locator("button").first().click();
        break;
       }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
});
