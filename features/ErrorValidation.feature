Feature: Greetings

    @Validation
    Scenario Outline: Placing the Order
        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username               | password       |
            | rahulChavan@gmail.com  | Kalanagar@12   |
            | shialiShetty@gmail.com | Karkana@12     |
            | parshyapawar@gmail.com | Ahilyanagar@12 |
            | play23wright@gmail.com | CamelTower@12  |