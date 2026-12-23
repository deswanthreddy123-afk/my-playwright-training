Feature: Operations Best Practice Considered file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Operations > 6.250 (in) Section tab >
  #             Best Practice Considered section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections / Copy to Domains buttons, the Import / Editor toggle and the
  # Mark as Completed toggle are not touched.

  Background:
    Given the user opens Operations for the "Best Practice Considered" section
    And the user selects the "6.250 (in) Section" tab for the "Best Practice Considered" Operations section
    And the user expands the "Best Practice Considered" Operations section panel

  @operations-best-practice
  Scenario: Delete all existing Best Practice Considered files
    Then the user deletes all existing files in the "Best Practice Considered" Operations section

  @operations-best-practice
  Scenario: Upload a file to the Best Practice Considered panel
    When the user uploads a file to the "Best Practice Considered" Operations section

  @operations-best-practice
  Scenario: Cancel deleting a Best Practice Considered file
    Then the user cancels the delete action in the "Best Practice Considered" Operations section

  @operations-best-practice
  Scenario: Confirm deleting a Best Practice Considered file
    Then the user confirms the delete action in the "Best Practice Considered" Operations section

  @operations-best-practice
  Scenario: Upload a second Best Practice Considered file
    Then the user uploads a second file to the "Best Practice Considered" Operations section

  @operations-best-practice
  Scenario: Upload a Best Practice Considered file to Schematic
    Then the user uploads a file to Schematic from the "Best Practice Considered" Operations section

  @operations-best-practice
  Scenario: Download the Best Practice Considered file
    When the user uploads a file to the "Best Practice Considered" Operations section
    Then the user downloads the file from the "Best Practice Considered" Operations section

  @operations-best-practice
  Scenario: Cancel overwriting a Best Practice Considered file
    When the user attempts to overwrite the file in the "Best Practice Considered" Operations section
    Then the user cancels the overwrite action in the "Best Practice Considered" Operations section

  @operations-best-practice
  Scenario: Overwrite a Best Practice Considered file
    When the user attempts to overwrite the file in the "Best Practice Considered" Operations section
    Then the user overwrites the file in the "Best Practice Considered" Operations section

  @operations-best-practice
  Scenario: Rename a Best Practice Considered file
    When the user clicks the Rename button for the second file in the "Best Practice Considered" Operations section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Best Practice Considered" Operations section shows the file renamed to "TESTING DEMO"
