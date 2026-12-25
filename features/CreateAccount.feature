Feature: Create and Retrieve Account Details

  @api
  Scenario Outline: create and get an account through API
    When I create an account with endpoint "<createAccountEndpoint>" by passing Name "<name>", Email "<email>", Password "<password>", Title "<title>", Date of birth "<Day>" "<Month>" "<Year>", First name "<first name>", Last name "<last name>", Company "<company>", Address1 "<address1>", Address2 "<address2>", Country "<country>", State "<state>", City "<city>", Zipcode "<Zipcode>" and Mobile Number "<mobile number>"
    Then I get response status code as 200
    And I get the responseCode as 201 and message as "User created!" in response
    When I get the created customer details with endpoint "<getAccountEndpoint>" and email "<email>"
    Then I get response status code as 200
    And I get the user name in response as "<name>"

    Examples:
      | createAccountEndpoint | getAccountEndpoint        | title | name         | email             | password   | Day | Month | Year | first name | last name | company     | address1         | address2 | country | state      | city    | Zipcode | mobile number |
      | /api/createAccount    | /api/getUserDetailByEmail | Mr.   | apitesting00 | testqq12@test.com | tester@007 |   1 |     1 | 1990 | test       | user      | testcompany | 100, test street | ECR      | Canada  | Tamil Nadu | chennai |  600100 |    9999988888 |
