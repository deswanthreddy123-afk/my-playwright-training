Feature: Best Practice Considered file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Drilling Engineering > 6.250 (in) Section tab >
  #             Best Practice Considered section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections / Copy to Domains buttons and the Mark as Completed toggle are not touched.

  Background:
    Given the user opens Drilling Engineering for Best Practice Considered
    And the user selects the "6.250 (in) Section" tab for Best Practice Considered
    And the user expands the Best Practice Considered panel

  @best-practice
  Scenario: Delete all existing Best Practice Considered files
    Then the user deletes all existing Best Practice Considered files

  @best-practice
  Scenario: Upload a file to the Best Practice Considered panel
    When the user uploads a file to Best Practice Considered

  @best-practice
  Scenario: Cancel deleting a Best Practice Considered file
    Then the user cancels the Best Practice Considered delete action

  @best-practice
  Scenario: Confirm deleting a Best Practice Considered file
    Then the user confirms the Best Practice Considered delete action

  @best-practice
  Scenario: Upload a second Best Practice Considered file
    Then the user uploads a second file to Best Practice Considered

  @best-practice
  Scenario: Upload a Best Practice Considered file to Schematic
    Then the user uploads a Best Practice Considered file to Schematic

  @best-practice
  Scenario: Download the Best Practice Considered file
    When the user uploads a file to Best Practice Considered
    Then the user downloads the Best Practice Considered file

  @best-practice
  Scenario: Cancel overwriting a Best Practice Considered file
    When the user attempts to overwrite the Best Practice Considered file
    Then the user cancels the Best Practice Considered overwrite action

  @best-practice
  Scenario: Overwrite a Best Practice Considered file
    When the user attempts to overwrite the Best Practice Considered file
    Then the user overwrites the Best Practice Considered file

  @best-practice
  Scenario: Rename a Best Practice Considered file
    When the user clicks the Rename button for the second Best Practice Considered file to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the Best Practice Considered file is renamed to "TESTING DEMO"
