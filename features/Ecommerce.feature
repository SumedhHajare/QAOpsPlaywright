Feature: Greetings
# to run all feature file: npx cucumber-js --exit   
# to run paralle and html report: npx cucumber-js features/Ecommerce.feature --parallel 2 --exit --format html:cucumber-report.html
# to run with tag: npx cucumber-js --tags "@Validation" --exit
    @Regression
    Scenario: Placing the Order
        Given a login to Ecommerce application with "play23wright@gmail.com" and "CamelTower@12"
        When Add "ZARA COAT 3" to Cart
        Then Verify "ZARA COAT 3" is displayed in the cart
        When Enter valid details and place the order
        Then Verify order is present in the OrderHistory

    @Regression
    Scenario Outline: Wroong credential Login
        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username               | password       |
            | rahulChavan@gmail.com  | Kalanagar@12   |
            # | shialiShetty@gmail.com | Karkana@12     |
            # | parshyapawar@gmail.com | Ahilyanagar@12 |
            # | play23wright@gmail.com | CamelTower@12  |