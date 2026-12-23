Feature: Contact Us page

  @file_upload @javascript_alert
  Scenario Outline: File upload and alert
    Given user navigates to AutomationExercise website
    Then verify home page is displayed
    Given I am on contact us page
    When I enter Name "<Name>", Email "<Email>", Subject "<Subject>" and Message "<Message>"
    And I upload a file
    And I click ok in popup alert
    And I click on Submit button
    Then Success message is displayed

    Examples:
      | Name | Email         | Subject | Message      |
      | test | test@test.com | testing | test message |

  @new_tab
  Scenario: Open products page in new tab
    Given user navigates to AutomationExercise website
    Then verify home page is displayed
    When middle click on Products link
    Then verify products page is displayed in new tab
