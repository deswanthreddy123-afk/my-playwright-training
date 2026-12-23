Feature: SDL Logging Requirement file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > SDL > Logging Requirement section
  # Upload file: testdata/Testing.jpg
  # The delete-all scenario removes existing files. The Copy to Sections button, Import / Editor toggle
  # and Mark as Completed are not touched.

  Background:
    Given the user opens SDL for the "Logging Requirement" section
    And the user expands the "Logging Requirement" SDL section panel

  @sdl-logging-requirement
  Scenario: Delete all existing Logging Requirement files
    Then the user deletes all existing files in the "Logging Requirement" SDL section

  @sdl-logging-requirement
  Scenario: Upload a file to the Logging Requirement panel
    When the user uploads a file to the "Logging Requirement" SDL section

  @sdl-logging-requirement
  Scenario: Cancel deleting a Logging Requirement file
    Then the user cancels the delete action in the "Logging Requirement" SDL section

  @sdl-logging-requirement
  Scenario: Confirm deleting a Logging Requirement file
    Then the user confirms the delete action in the "Logging Requirement" SDL section

  @sdl-logging-requirement
  Scenario: Upload a second Logging Requirement file
    Then the user uploads a second file to the "Logging Requirement" SDL section

  @sdl-logging-requirement
  Scenario: Upload a Logging Requirement file to Schematic
    Then the user uploads a file to Schematic from the "Logging Requirement" SDL section

  @sdl-logging-requirement
  Scenario: Download the Logging Requirement file
    When the user uploads a file to the "Logging Requirement" SDL section
    Then the user downloads the file from the "Logging Requirement" SDL section

  @sdl-logging-requirement
  Scenario: Cancel overwriting a Logging Requirement file
    When the user attempts to overwrite the file in the "Logging Requirement" SDL section
    Then the user cancels the overwrite action in the "Logging Requirement" SDL section

  @sdl-logging-requirement
  Scenario: Overwrite a Logging Requirement file
    When the user attempts to overwrite the file in the "Logging Requirement" SDL section
    Then the user overwrites the file in the "Logging Requirement" SDL section

  @sdl-logging-requirement
  Scenario: Rename a Logging Requirement file
    When the user clicks the Rename button for the second file in the "Logging Requirement" SDL section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Logging Requirement" SDL section shows the file renamed to "TESTING DEMO"
