class OrdersHistoryPage {
    constructor(page) {
        this.page = page;

        this.ordersTable = page.locator("tbody");              // ✅ table
        this.rows = page.locator("tbody tr");                  // ✅ rows
        this.orderIdDetails = page.locator(".col-text");       // ✅ order details page
    }

    async searchOrderAndSelect(orderId) {
        await this.ordersTable.waitFor();

        for (let i = 0; i < await this.rows.count(); i++) {
            const rowOrderId = await this.rows.nth(i).locator("th").textContent();

            if (orderId.includes(rowOrderId)) {
                await this.rows.nth(i).locator("button").first().click();
                break;
            }
        }
    }

    async getOrderId() {
        return await this.orderIdDetails.textContent();
    }
}
module.exports = {OrdersHistoryPage};