const {test, expect} = require('@playwright/test');
// const { use } = require('react');

test('Client App login', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/client');
    console.log(await page.title());
    const userEmail = "play23wright@gmail.com";
    const userName =  page.getByPlaceholder("email@example.com");
    const passward =  page.getByPlaceholder("enter your passsword");
    const signIn   =  page.getByRole('button',{name: 'Login'});
    const productName = "ZARA COAT 3";
    // const cart = page.locator("[routerlink*='cart']");

    await userName.fill(userEmail);
    await passward.fill("CamelTower@12");
    await signIn.click();
    await page.waitForLoadState("networkidle");
    await page.locator(".card-body b").first().waitFor();
    await page.locator(".card-body").filter({hasText:productName}).getByRole("button",{name:'Add to Cart'}).click();
    await page.getByRole('listitem').getByRole('button',{name:'Cart'}).click();
    await page.locator("div li").first().waitFor();
    await expect(page.getByText(productName)).toBeVisible();
    await page.getByRole("button",{name:'Checkout'}).click();
    await page.getByPlaceholder("Select Country").pressSequentially("Ind",{delay:150});
    await page.getByRole("button",{name:'India'}).nth(1).click();
    await page.getByText("Place Order ").click();
    await expect(page.getByText("Thankyou for the order.")).toBeVisible();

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
