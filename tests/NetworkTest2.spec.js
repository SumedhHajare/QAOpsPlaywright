const { test, expect } = require("@playwright/test");

test('@Security test request intercept', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("#userEmail").fill("play23wright@gmail.com");
    await page.locator("#userPassword").fill("CamelTower@12");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.locator("[routerlink*='cart']").click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b53f6765465b6" }))
    await page.locator("button:has-text('View')").first().waitFor();
    await page.locator('button').filter({ hasText: 'View' }).last().click();
    // await page.pause();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to veiw this order");
})