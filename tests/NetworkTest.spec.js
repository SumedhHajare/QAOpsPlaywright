const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('../utils/APIUtils')
const loginPayload = {
    userEmail: "play23wright@gmail.com",
    userPassword: "CamelTower@12"
};

const orderPayload = {
    orders: [{
        country: "Cuba",
        productOrderedId: "6960eac0c941646b7a8b3e68"
    }]
};
const fakePayloadOrders = { data: [], message: "No Orders" };

let response;

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);

});

test('client App login', async ({ page }) => {
    // const apiUtils = new APIUtils(apiContext, loginPayload)
    // const orderId = createOrder(orderPayload);
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto("https://rahulshettyacademy.com/client/");
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayloadOrders);
            route.fulfill(
                {
                    response,
                    body,
                }
            )
        }
    )

    await page.locator("button[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    console.log("The Response is:-" + await page.locator(".mt-4").textContent());

});
