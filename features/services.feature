
Feature: EPAM Services page

  As a website visitor
  I want to open the Services page
  So that I can learn about EPAM services

  Background:
    Given the user opens the EPAM Services page

  Scenario: Verify Services page is opened
    Then the Services page should be displayed

  Scenario: Verify Services page heading
    Then the Services page heading should be displayed
