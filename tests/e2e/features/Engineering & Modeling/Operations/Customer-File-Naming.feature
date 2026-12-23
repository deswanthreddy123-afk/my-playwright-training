Feature: Operations Customer File Naming file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Operations > 6.250 (in) Section tab >
  #             Customer File Naming section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections button and the Import / Editor toggle are not touched.

  Background:
    Given the user opens Operations for the "Customer File Naming" section
    And the user selects the "6.250 (in) Section" tab for the "Customer File Naming" Operations section
    And the user expands the "Customer File Naming" Operations section panel

  @operations-customer-file-naming
  Scenario: Delete all existing Customer File Naming files
    Then the user deletes all existing files in the "Customer File Naming" Operations section

  @operations-customer-file-naming
  Scenario: Upload a file to the Customer File Naming panel
    When the user uploads a file to the "Customer File Naming" Operations section

  @operations-customer-file-naming
  Scenario: Cancel deleting a Customer File Naming file
    Then the user cancels the delete action in the "Customer File Naming" Operations section

  @operations-customer-file-naming
  Scenario: Confirm deleting a Customer File Naming file
    Then the user confirms the delete action in the "Customer File Naming" Operations section

  @operations-customer-file-naming
  Scenario: Upload a second Customer File Naming file
    Then the user uploads a second file to the "Customer File Naming" Operations section

  @operations-customer-file-naming
  Scenario: Upload a Customer File Naming file to Schematic
    Then the user uploads a file to Schematic from the "Customer File Naming" Operations section

  @operations-customer-file-naming
  Scenario: Download the Customer File Naming file
    When the user uploads a file to the "Customer File Naming" Operations section
    Then the user downloads the file from the "Customer File Naming" Operations section

  @operations-customer-file-naming
  Scenario: Cancel overwriting a Customer File Naming file
    When the user attempts to overwrite the file in the "Customer File Naming" Operations section
    Then the user cancels the overwrite action in the "Customer File Naming" Operations section

  @operations-customer-file-naming
  Scenario: Overwrite a Customer File Naming file
    When the user attempts to overwrite the file in the "Customer File Naming" Operations section
    Then the user overwrites the file in the "Customer File Naming" Operations section

  @operations-customer-file-naming
  Scenario: Rename a Customer File Naming file
    When the user clicks the Rename button for the second file in the "Customer File Naming" Operations section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Customer File Naming" Operations section shows the file renamed to "TESTING DEMO"
