Feature: Subsurface Advanced Processing/Interpretation file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Subsurface > 6.250 (in) Section tab >
  #             Advanced Processing/Interpretation section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections button, the Import / Editor toggle and the Mark as Completed toggle
  # are not touched.

  Background:
    Given the user opens Subsurface for Advanced Processing Interpretation
    And the user selects the "6.250 (in) Section" tab for Subsurface Advanced Processing Interpretation
    And the user expands the Subsurface Advanced Processing Interpretation panel

  @subsurface-advanced-processing
  Scenario: Delete all existing Advanced Processing/Interpretation files
    Then the user deletes all existing Subsurface Advanced Processing Interpretation files

  @subsurface-advanced-processing
  Scenario: Upload a file to the Advanced Processing/Interpretation panel
    When the user uploads a file to Subsurface Advanced Processing Interpretation

  @subsurface-advanced-processing
  Scenario: Cancel deleting an Advanced Processing/Interpretation file
    Then the user cancels the Subsurface Advanced Processing Interpretation delete action

  @subsurface-advanced-processing
  Scenario: Confirm deleting an Advanced Processing/Interpretation file
    Then the user confirms the Subsurface Advanced Processing Interpretation delete action

  @subsurface-advanced-processing
  Scenario: Upload a second Advanced Processing/Interpretation file
    Then the user uploads a second file to Subsurface Advanced Processing Interpretation

  @subsurface-advanced-processing
  Scenario: Upload an Advanced Processing/Interpretation file to Schematic
    Then the user uploads a Subsurface Advanced Processing Interpretation file to Schematic

  @subsurface-advanced-processing
  Scenario: Download the Advanced Processing/Interpretation file
    When the user uploads a file to Subsurface Advanced Processing Interpretation
    Then the user downloads the Subsurface Advanced Processing Interpretation file

  @subsurface-advanced-processing
  Scenario: Cancel overwriting an Advanced Processing/Interpretation file
    When the user attempts to overwrite the Subsurface Advanced Processing Interpretation file
    Then the user cancels the Subsurface Advanced Processing Interpretation overwrite action

  @subsurface-advanced-processing
  Scenario: Overwrite an Advanced Processing/Interpretation file
    When the user attempts to overwrite the Subsurface Advanced Processing Interpretation file
    Then the user overwrites the Subsurface Advanced Processing Interpretation file

  @subsurface-advanced-processing
  Scenario: Rename an Advanced Processing/Interpretation file
    When the user clicks the Rename button for the second Subsurface Advanced Processing Interpretation file to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the Subsurface Advanced Processing Interpretation file is renamed to "TESTING DEMO"
