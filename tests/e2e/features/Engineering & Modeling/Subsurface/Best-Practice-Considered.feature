Feature: Subsurface Best Practice Considered file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Subsurface > 6.250 (in) Section tab >
  #             Best Practice Considered section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections / Copy to Domains buttons, the Import / Editor toggle and the
  # Mark as Completed toggle are not touched.

  Background:
    Given the user opens Subsurface for Best Practice Considered
    And the user selects the "6.250 (in) Section" tab for Subsurface Best Practice Considered
    And the user expands the Subsurface Best Practice Considered panel

  @subsurface-best-practice
  Scenario: Delete all existing Best Practice Considered files
    Then the user deletes all existing Subsurface Best Practice Considered files

  @subsurface-best-practice
  Scenario: Upload a file to the Best Practice Considered panel
    When the user uploads a file to Subsurface Best Practice Considered

  @subsurface-best-practice
  Scenario: Cancel deleting a Best Practice Considered file
    Then the user cancels the Subsurface Best Practice Considered delete action

  @subsurface-best-practice
  Scenario: Confirm deleting a Best Practice Considered file
    Then the user confirms the Subsurface Best Practice Considered delete action

  @subsurface-best-practice
  Scenario: Upload a second Best Practice Considered file
    Then the user uploads a second file to Subsurface Best Practice Considered

  @subsurface-best-practice
  Scenario: Upload a Best Practice Considered file to Schematic
    Then the user uploads a Subsurface Best Practice Considered file to Schematic

  @subsurface-best-practice
  Scenario: Download the Best Practice Considered file
    When the user uploads a file to Subsurface Best Practice Considered
    Then the user downloads the Subsurface Best Practice Considered file

  @subsurface-best-practice
  Scenario: Cancel overwriting a Best Practice Considered file
    When the user attempts to overwrite the Subsurface Best Practice Considered file
    Then the user cancels the Subsurface Best Practice Considered overwrite action

  @subsurface-best-practice
  Scenario: Overwrite a Best Practice Considered file
    When the user attempts to overwrite the Subsurface Best Practice Considered file
    Then the user overwrites the Subsurface Best Practice Considered file

  @subsurface-best-practice
  Scenario: Rename a Best Practice Considered file
    When the user clicks the Rename button for the second Subsurface Best Practice Considered file to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the Subsurface Best Practice Considered file is renamed to "TESTING DEMO"
