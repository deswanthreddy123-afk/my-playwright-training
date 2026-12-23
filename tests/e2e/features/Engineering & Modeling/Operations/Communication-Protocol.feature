Feature: Operations Communication Protocol file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Operations > 6.250 (in) Section tab >
  #             Communication Protocol section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections button and the Import / Editor toggle are not touched.

  Background:
    Given the user opens Operations for the "Communication Protocol" section
    And the user selects the "6.250 (in) Section" tab for the "Communication Protocol" Operations section
    And the user expands the "Communication Protocol" Operations section panel

  @operations-communication-protocol
  Scenario: Delete all existing Communication Protocol files
    Then the user deletes all existing files in the "Communication Protocol" Operations section

  @operations-communication-protocol
  Scenario: Upload a file to the Communication Protocol panel
    When the user uploads a file to the "Communication Protocol" Operations section

  @operations-communication-protocol
  Scenario: Cancel deleting a Communication Protocol file
    Then the user cancels the delete action in the "Communication Protocol" Operations section

  @operations-communication-protocol
  Scenario: Confirm deleting a Communication Protocol file
    Then the user confirms the delete action in the "Communication Protocol" Operations section

  @operations-communication-protocol
  Scenario: Upload a second Communication Protocol file
    Then the user uploads a second file to the "Communication Protocol" Operations section

  @operations-communication-protocol
  Scenario: Upload a Communication Protocol file to Schematic
    Then the user uploads a file to Schematic from the "Communication Protocol" Operations section

  @operations-communication-protocol
  Scenario: Download the Communication Protocol file
    When the user uploads a file to the "Communication Protocol" Operations section
    Then the user downloads the file from the "Communication Protocol" Operations section

  @operations-communication-protocol
  Scenario: Cancel overwriting a Communication Protocol file
    When the user attempts to overwrite the file in the "Communication Protocol" Operations section
    Then the user cancels the overwrite action in the "Communication Protocol" Operations section

  @operations-communication-protocol
  Scenario: Overwrite a Communication Protocol file
    When the user attempts to overwrite the file in the "Communication Protocol" Operations section
    Then the user overwrites the file in the "Communication Protocol" Operations section

  @operations-communication-protocol
  Scenario: Rename a Communication Protocol file
    When the user clicks the Rename button for the second file in the "Communication Protocol" Operations section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Communication Protocol" Operations section shows the file renamed to "TESTING DEMO"
