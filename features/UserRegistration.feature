@practice
Feature: User registration

  @launch
  Scenario Outline: User should be able to launch the site
    Given user navigates to AutomationExercise website
    Then verify home page is displayed

  @registration
  Scenario Outline: User should be able to register successfully with valid credentials
    Given user navigates to AutomationExercise website
    Then verify home page is displayed
    When user clicks on "Signup_Login" button
    Then Verify "New User Signup!" is visible
    When user enters name "<name>" and email address "<email>"
    And user clicks on Signup button
    Then "ENTER ACCOUNT INFORMATION" is visible
    When user fills Title "<title>", Name "<name>", Email "<email>", Password "<password>" and Date of birth "<Day>" "<Month>" "<Year>"
    And user select the checkbox "Sign up for our newsletter!"
    And user select the checkbox "Receive special offers from our partners!"
    And user fill First name "<first name>", Last name "<last name>", Company "<company>", Address "<address>", Address2 "<address2>", Country "<country>", State "<state>", City "<city>", Zipcode "<Zipcode>" and Mobile Number "<mobile number>"
    And user click on "Create Account" button
    Then verify that "ACCOUNT CREATED!" is visible
    When user clicks on "Continue" button
    Then verify that "Logged in as username" is visible
    When user clicks on "Delete Account" button
    Then verify that "ACCOUNT DELETED!" is visible
    When user clicks on "Continue" button

    Examples:
      | name | email            | title | name | email            | password   | Day | Month | Year | first name | last name | company     | address          | address2 | country | state      | city    | Zipcode | mobile number |
      | test | testqq4@test.com | Mr.   | test | testqq4@test.com | tester@007 |   1 |     1 | 1990 | test       | user      | testcompany | 100, test street | ECR      | Canada  | Tamil Nadu | chennai |  600100 |    9999988888 |

  @failedreport
  Scenario Outline: Failed report generation
    Given user navigates to AutomationExercise website
    Then verify home page is displayed
    When user clicks on "Signup_Login" button
    Then Verify "New User Signup!" is visible
    When user enters name "<name>" and email address "<email>"
    And user clicks on Signup button
    Then "ENTER ACCOUNT INFORMATION" is visible

    Examples:
      | name | email            |
      |      | testqq3@test.com |

  @save_login
  Scenario Outline: Login and save logged in state
    Given user navigates to AutomationExercise website
    Then verify home page is displayed
    When user clicks on "Signup_Login" button
    Then Verify "New User Signup!" is visible
    When user enters email address "<email>" and password "<password>" in Login section
    And user clicks on "Login" button
    Then verify loggedin page is displayed
    And save the loggedin user session

    Examples:
      | email            | password   |
      | testqq3@test.com | tester@007 |

  @authenticated @place_order @download
  Scenario Outline: Place order and download invoice
    Given user navigates to AutomationExercise website
    Then verify loggedin page is displayed
    When I add product to cart
    And I place the order "<cardName>" "<cardNumber>" "<cvc>" "<expirationMonth>" "<expirationYear>"
    And I download the invoice

    Examples:
      | cardName | cardNumber       | cvc | expirationMonth | expirationYear |
      | test     | 1234567812345678 | 123 |              12 |           2030 |

  @webtable @authenticated
  Scenario Outline: verify price of products
    Given user navigates to AutomationExercise website
    Then verify loggedin page is displayed
    When I add products to cart
    Then verify the prices

  @frames
  Scenario Outline: Frames
    Given user navigates to demoqa website
    Then verify frames in Frames page
    Given user navigates to demoqa website nested frames page
    Then verify text in nested frames page

  @mongodb
  Scenario Outline: MongoDB
    Given read values from mongodb

