Feature: Operations Real Time Deliverables file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Operations > 6.250 (in) Section tab >
  #             Real Time Deliverables section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections button and the Import / Editor toggle are not touched.

  Background:
    Given the user opens Operations for the "Real Time Deliverables" section
    And the user selects the "6.250 (in) Section" tab for the "Real Time Deliverables" Operations section
    And the user expands the "Real Time Deliverables" Operations section panel

  @operations-real-time-deliverables
  Scenario: Delete an existing Real Time Deliverables file
    Then the user deletes an existing file in the "Real Time Deliverables" Operations section

  @operations-real-time-deliverables
  Scenario: Upload a file to the Real Time Deliverables panel
    When the user uploads a file to the "Real Time Deliverables" Operations section

  @operations-real-time-deliverables
  Scenario: Cancel deleting a Real Time Deliverables file
    Then the user cancels the delete action in the "Real Time Deliverables" Operations section

  @operations-real-time-deliverables
  Scenario: Confirm deleting a Real Time Deliverables file
    Then the user confirms the delete action in the "Real Time Deliverables" Operations section

  @operations-real-time-deliverables
  Scenario: Upload a second Real Time Deliverables file
    Then the user uploads a second file to the "Real Time Deliverables" Operations section

  @operations-real-time-deliverables
  Scenario: Upload a Real Time Deliverables file to Schematic
    Then the user uploads a file to Schematic from the "Real Time Deliverables" Operations section

  @operations-real-time-deliverables
  Scenario: Download the Real Time Deliverables file
    When the user uploads a file to the "Real Time Deliverables" Operations section
    Then the user downloads the file from the "Real Time Deliverables" Operations section

  @operations-real-time-deliverables
  Scenario: Cancel overwriting a Real Time Deliverables file
    When the user attempts to overwrite the file in the "Real Time Deliverables" Operations section
    Then the user cancels the overwrite action in the "Real Time Deliverables" Operations section

  @operations-real-time-deliverables
  Scenario: Overwrite a Real Time Deliverables file
    When the user attempts to overwrite the file in the "Real Time Deliverables" Operations section
    Then the user overwrites the file in the "Real Time Deliverables" Operations section
