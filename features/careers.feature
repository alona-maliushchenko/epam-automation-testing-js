
Feature: EPAM Careers page

  As a website visitor
  I want to open the Careers page
  So that I can explore career opportunities

  Background:
    Given the user opens the EPAM Careers page

  Scenario: Verify Careers page is opened
    Then the Careers page should be displayed

  Scenario: Verify job search button is displayed
    Then the job search button should be displayed
