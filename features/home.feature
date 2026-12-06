
Feature: EPAM Home page

  As a website visitor
  I want to interact with the EPAM home page
  So that I can navigate through the website

  Background:
    Given the user opens the EPAM home page

  Scenario: Verify EPAM logo is displayed
    Then the EPAM logo should be displayed

  Scenario: Verify EPAM logo links to the home page
    Then the EPAM logo should link to the home page

  Scenario: Open and close the burger menu
    When the user clicks the burger menu
    Then the navigation menu should be displayed
    And the navigation menu should contain 5 links
    And the navigation menu should contain the following links:
      | Services   |
      | Industries |
      | Insights   |
      | About      |
      | Careers    |
    When the user clicks the burger menu
    Then the navigation menu should not be displayed
