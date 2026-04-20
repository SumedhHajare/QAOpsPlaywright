const { CartPage } = require("./CartPage");
const { DashBoardPage } = require("./DashBoardPage");
const { LoginPage } = require("./LoginPage");
const { OrdersHistoryPage } = require("./OrdersHistoryPage");
const { OrdersReviewPage } = require("./OrdersReviewPage");

class POManager{
    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashBoardPage(this.page);
        this.ordersHistoryPage = new OrdersHistoryPage(this.page);
        this.ordersReviewPage = new OrdersReviewPage(this.page);
        this.cartPage = new CartPage(this.page);
    }
    getCartPage(){
        return this.cartPage;
    }
    
    getOrdersReviewPage(){
        return this.ordersReviewPage;
    }
    getOrdersHistoryPage(){
        return this.ordersHistoryPage;
    }
    getLoginPage(){
        return this.loginPage;
    }
    getDashboardPage(){
        return this.dashboardPage;
    }
}
module.exports = {POManager};