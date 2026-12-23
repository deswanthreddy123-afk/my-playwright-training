Feature: Operations Logging Procedures file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Operations > 6.250 (in) Section tab >
  #             Logging Procedures section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections button and the Import / Editor toggle are not touched.

  Background:
    Given the user opens Operations for the "Logging Procedures" section
    And the user selects the "6.250 (in) Section" tab for the "Logging Procedures" Operations section
    And the user expands the "Logging Procedures" Operations section panel

  @operations-logging-procedures
  Scenario: Delete all existing Logging Procedures files
    Then the user deletes all existing files in the "Logging Procedures" Operations section

  @operations-logging-procedures
  Scenario: Upload a file to the Logging Procedures panel
    When the user uploads a file to the "Logging Procedures" Operations section

  @operations-logging-procedures
  Scenario: Cancel deleting a Logging Procedures file
    Then the user cancels the delete action in the "Logging Procedures" Operations section

  @operations-logging-procedures
  Scenario: Confirm deleting a Logging Procedures file
    Then the user confirms the delete action in the "Logging Procedures" Operations section

  @operations-logging-procedures
  Scenario: Upload a second Logging Procedures file
    Then the user uploads a second file to the "Logging Procedures" Operations section

  @operations-logging-procedures
  Scenario: Upload a Logging Procedures file to Schematic
    Then the user uploads a file to Schematic from the "Logging Procedures" Operations section

  @operations-logging-procedures
  Scenario: Download the Logging Procedures file
    When the user uploads a file to the "Logging Procedures" Operations section
    Then the user downloads the file from the "Logging Procedures" Operations section

  @operations-logging-procedures
  Scenario: Cancel overwriting a Logging Procedures file
    When the user attempts to overwrite the file in the "Logging Procedures" Operations section
    Then the user cancels the overwrite action in the "Logging Procedures" Operations section

  @operations-logging-procedures
  Scenario: Overwrite a Logging Procedures file
    When the user attempts to overwrite the file in the "Logging Procedures" Operations section
    Then the user overwrites the file in the "Logging Procedures" Operations section

  @operations-logging-procedures
  Scenario: Rename a Logging Procedures file
    When the user clicks the Rename button for the second file in the "Logging Procedures" Operations section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Logging Procedures" Operations section shows the file renamed to "TESTING DEMO"
