Feature: Subsurface Well Targets Subsurface Summary file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Subsurface > 6.250 (in) Section tab >
  #             Well Targets Subsurface Summary section
  # Upload file: testdata/Testing.jpg
  # The Reservoir Type dropdown, the Copy to Sections button, the Import / Editor toggle and the
  # Mark as Completed toggle are not touched.

  Background:
    Given the user opens Subsurface for Well Targets Subsurface Summary
    And the user selects the "6.250 (in) Section" tab for Subsurface Well Targets Subsurface Summary
    And the user expands the Subsurface Well Targets Subsurface Summary panel

  @subsurface-well-targets
  Scenario: Delete all existing Well Targets Subsurface Summary files
    Then the user deletes all existing Subsurface Well Targets Subsurface Summary files

  @subsurface-well-targets
  Scenario: Upload a file to the Well Targets Subsurface Summary panel
    When the user uploads a file to Subsurface Well Targets Subsurface Summary

  @subsurface-well-targets
  Scenario: Cancel deleting a Well Targets Subsurface Summary file
    Then the user cancels the Subsurface Well Targets Subsurface Summary delete action

  @subsurface-well-targets
  Scenario: Confirm deleting a Well Targets Subsurface Summary file
    Then the user confirms the Subsurface Well Targets Subsurface Summary delete action

  @subsurface-well-targets
  Scenario: Upload a second Well Targets Subsurface Summary file
    Then the user uploads a second file to Subsurface Well Targets Subsurface Summary

  @subsurface-well-targets
  Scenario: Upload a Well Targets Subsurface Summary file to Schematic
    Then the user uploads a Subsurface Well Targets Subsurface Summary file to Schematic

  @subsurface-well-targets
  Scenario: Download the Well Targets Subsurface Summary file
    When the user uploads a file to Subsurface Well Targets Subsurface Summary
    Then the user downloads the Subsurface Well Targets Subsurface Summary file

  @subsurface-well-targets
  Scenario: Cancel overwriting a Well Targets Subsurface Summary file
    When the user attempts to overwrite the Subsurface Well Targets Subsurface Summary file
    Then the user cancels the Subsurface Well Targets Subsurface Summary overwrite action

  @subsurface-well-targets
  Scenario: Overwrite a Well Targets Subsurface Summary file
    When the user attempts to overwrite the Subsurface Well Targets Subsurface Summary file
    Then the user overwrites the Subsurface Well Targets Subsurface Summary file

  @subsurface-well-targets
  Scenario: Rename a Well Targets Subsurface Summary file
    When the user clicks the Rename button for the second Subsurface Well Targets Subsurface Summary file to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the Subsurface Well Targets Subsurface Summary file is renamed to "TESTING DEMO"
