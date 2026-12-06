
Feature: EPAM website pages

  As a website visitor
  I want to open different EPAM pages
  So that I can check their content

  Scenario Outline: Verify page heading
    Given the user opens the "<page>" page

    Examples:
      | page     | heading  |
      | Services | Services |

