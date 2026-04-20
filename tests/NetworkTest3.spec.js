const { test, expect } = require("@playwright/test");

test('@Security test request intercept', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("#userEmail").fill("play23wright@gmail.com");
    await page.locator("#userPassword").fill("CamelTower@12");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');

    await page.route("**/api/ecom/order/get-orders-details?id=*",
        async route => {
            const response = await route.fetch(); // get original response
            const body = await response.json();

            // ✅ Modify safely instead of breaking
            body.message = "You are not authorize to veiw this order";

            await route.fulfill({
                response,
                body: JSON.stringify(body)
            });
        }
    );

    await page.locator("[routerlink*='cart']").click();

    await page.locator("button:has-text('View')").first().click();

    await expect(page.locator("p").last())
        .toHaveText("You are not authorize to veiw this order");
});