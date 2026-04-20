const base = require('@playwright/test');

exports.customtest = base.test.extend({
    testDataForOrder: {
        username: "play23wright@gmail.com",
        password: "CamelTower@12",
        productName: "ZARA COAT 3"
    }
})