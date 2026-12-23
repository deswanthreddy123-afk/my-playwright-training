Feature: Operations Recorded Deliverables file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Operations > 6.250 (in) Section tab >
  #             Recorded Deliverables section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections button and the Import / Editor toggle are not touched.

  Background:
    Given the user opens Operations for the "Recorded Deliverables" section
    And the user selects the "6.250 (in) Section" tab for the "Recorded Deliverables" Operations section
    And the user expands the "Recorded Deliverables" Operations section panel

  @operations-recorded-deliverables
  Scenario: Delete all existing Recorded Deliverables files
    Then the user deletes all existing files in the "Recorded Deliverables" Operations section

  @operations-recorded-deliverables
  Scenario: Upload a file to the Recorded Deliverables panel
    When the user uploads a file to the "Recorded Deliverables" Operations section

  @operations-recorded-deliverables
  Scenario: Cancel deleting a Recorded Deliverables file
    Then the user cancels the delete action in the "Recorded Deliverables" Operations section

  @operations-recorded-deliverables
  Scenario: Confirm deleting a Recorded Deliverables file
    Then the user confirms the delete action in the "Recorded Deliverables" Operations section

  @operations-recorded-deliverables
  Scenario: Upload a second Recorded Deliverables file
    Then the user uploads a second file to the "Recorded Deliverables" Operations section

  @operations-recorded-deliverables
  Scenario: Upload a Recorded Deliverables file to Schematic
    Then the user uploads a file to Schematic from the "Recorded Deliverables" Operations section

  @operations-recorded-deliverables
  Scenario: Download the Recorded Deliverables file
    When the user uploads a file to the "Recorded Deliverables" Operations section
    Then the user downloads the file from the "Recorded Deliverables" Operations section

  @operations-recorded-deliverables
  Scenario: Cancel overwriting a Recorded Deliverables file
    When the user attempts to overwrite the file in the "Recorded Deliverables" Operations section
    Then the user cancels the overwrite action in the "Recorded Deliverables" Operations section

  @operations-recorded-deliverables
  Scenario: Overwrite a Recorded Deliverables file
    When the user attempts to overwrite the file in the "Recorded Deliverables" Operations section
    Then the user overwrites the file in the "Recorded Deliverables" Operations section

  @operations-recorded-deliverables
  Scenario: Rename a Recorded Deliverables file
    When the user clicks the Rename button for the second file in the "Recorded Deliverables" Operations section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Recorded Deliverables" Operations section shows the file renamed to "TESTING DEMO"
