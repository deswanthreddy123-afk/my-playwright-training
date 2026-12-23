Feature: SDL Logging Procedures file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > SDL > Logging Procedures section
  # Upload file: testdata/Testing.jpg
  # The delete-all scenario removes existing files. The Copy to Sections button, Import / Editor toggle
  # and Mark as Completed are not touched.

  Background:
    Given the user opens SDL for the "Logging Procedures" section
    And the user expands the "Logging Procedures" SDL section panel

  @sdl-logging-procedures
  Scenario: Delete all existing Logging Procedures files
    Then the user deletes all existing files in the "Logging Procedures" SDL section

  @sdl-logging-procedures
  Scenario: Upload a file to the Logging Procedures panel
    When the user uploads a file to the "Logging Procedures" SDL section

  @sdl-logging-procedures
  Scenario: Cancel deleting a Logging Procedures file
    Then the user cancels the delete action in the "Logging Procedures" SDL section

  @sdl-logging-procedures
  Scenario: Confirm deleting a Logging Procedures file
    Then the user confirms the delete action in the "Logging Procedures" SDL section

  @sdl-logging-procedures
  Scenario: Upload a second Logging Procedures file
    Then the user uploads a second file to the "Logging Procedures" SDL section

  @sdl-logging-procedures
  Scenario: Upload a Logging Procedures file to Schematic
    Then the user uploads a file to Schematic from the "Logging Procedures" SDL section

  @sdl-logging-procedures
  Scenario: Download the Logging Procedures file
    When the user uploads a file to the "Logging Procedures" SDL section
    Then the user downloads the file from the "Logging Procedures" SDL section

  @sdl-logging-procedures
  Scenario: Cancel overwriting a Logging Procedures file
    When the user attempts to overwrite the file in the "Logging Procedures" SDL section
    Then the user cancels the overwrite action in the "Logging Procedures" SDL section

  @sdl-logging-procedures
  Scenario: Overwrite a Logging Procedures file
    When the user attempts to overwrite the file in the "Logging Procedures" SDL section
    Then the user overwrites the file in the "Logging Procedures" SDL section

  @sdl-logging-procedures
  Scenario: Rename a Logging Procedures file
    When the user clicks the Rename button for the second file in the "Logging Procedures" SDL section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Logging Procedures" SDL section shows the file renamed to "TESTING DEMO"
