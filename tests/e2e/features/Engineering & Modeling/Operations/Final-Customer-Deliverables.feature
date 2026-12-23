Feature: Operations Final Customer Deliverables file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Operations > 6.250 (in) Section tab >
  #             Final Customer Deliverables section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections button and the Import / Editor toggle are not touched.

  Background:
    Given the user opens Operations for the "Final Customer Deliverables" section
    And the user selects the "6.250 (in) Section" tab for the "Final Customer Deliverables" Operations section
    And the user expands the "Final Customer Deliverables" Operations section panel

  @operations-final-customer-deliverables
  Scenario: Delete all existing Final Customer Deliverables files
    Then the user deletes all existing files in the "Final Customer Deliverables" Operations section

  @operations-final-customer-deliverables
  Scenario: Upload a file to the Final Customer Deliverables panel
    When the user uploads a file to the "Final Customer Deliverables" Operations section

  @operations-final-customer-deliverables
  Scenario: Cancel deleting a Final Customer Deliverables file
    Then the user cancels the delete action in the "Final Customer Deliverables" Operations section

  @operations-final-customer-deliverables
  Scenario: Confirm deleting a Final Customer Deliverables file
    Then the user confirms the delete action in the "Final Customer Deliverables" Operations section

  @operations-final-customer-deliverables
  Scenario: Upload a second Final Customer Deliverables file
    Then the user uploads a second file to the "Final Customer Deliverables" Operations section

  @operations-final-customer-deliverables
  Scenario: Upload a Final Customer Deliverables file to Schematic
    Then the user uploads a file to Schematic from the "Final Customer Deliverables" Operations section

  @operations-final-customer-deliverables
  Scenario: Download the Final Customer Deliverables file
    When the user uploads a file to the "Final Customer Deliverables" Operations section
    Then the user downloads the file from the "Final Customer Deliverables" Operations section

  @operations-final-customer-deliverables
  Scenario: Cancel overwriting a Final Customer Deliverables file
    When the user attempts to overwrite the file in the "Final Customer Deliverables" Operations section
    Then the user cancels the overwrite action in the "Final Customer Deliverables" Operations section

  @operations-final-customer-deliverables
  Scenario: Overwrite a Final Customer Deliverables file
    When the user attempts to overwrite the file in the "Final Customer Deliverables" Operations section
    Then the user overwrites the file in the "Final Customer Deliverables" Operations section

  @operations-final-customer-deliverables
  Scenario: Rename a Final Customer Deliverables file
    When the user clicks the Rename button for the second file in the "Final Customer Deliverables" Operations section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Final Customer Deliverables" Operations section shows the file renamed to "TESTING DEMO"
