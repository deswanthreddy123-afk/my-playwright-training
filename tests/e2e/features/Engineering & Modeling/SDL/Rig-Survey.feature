Feature: SDL Rig Survey file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > SDL > Rig Survey section
  # Upload file: testdata/Testing.jpg
  # The delete-all scenario removes existing files. The Copy to Sections button, Import / Editor toggle
  # and Mark as Completed are not touched.

  Background:
    Given the user opens SDL for the "Rig Survey" section
    And the user expands the "Rig Survey" SDL section panel

  @sdl-rig-survey
  Scenario: Delete all existing Rig Survey files
    Then the user deletes all existing files in the "Rig Survey" SDL section

  @sdl-rig-survey
  Scenario: Upload a file to the Rig Survey panel
    When the user uploads a file to the "Rig Survey" SDL section

  @sdl-rig-survey
  Scenario: Cancel deleting a Rig Survey file
    Then the user cancels the delete action in the "Rig Survey" SDL section

  @sdl-rig-survey
  Scenario: Confirm deleting a Rig Survey file
    Then the user confirms the delete action in the "Rig Survey" SDL section

  @sdl-rig-survey
  Scenario: Upload a second Rig Survey file
    Then the user uploads a second file to the "Rig Survey" SDL section

  @sdl-rig-survey
  Scenario: Upload a Rig Survey file to Schematic
    Then the user uploads a file to Schematic from the "Rig Survey" SDL section

  @sdl-rig-survey
  Scenario: Download the Rig Survey file
    When the user uploads a file to the "Rig Survey" SDL section
    Then the user downloads the file from the "Rig Survey" SDL section

  @sdl-rig-survey
  Scenario: Cancel overwriting a Rig Survey file
    When the user attempts to overwrite the file in the "Rig Survey" SDL section
    Then the user cancels the overwrite action in the "Rig Survey" SDL section

  @sdl-rig-survey
  Scenario: Overwrite a Rig Survey file
    When the user attempts to overwrite the file in the "Rig Survey" SDL section
    Then the user overwrites the file in the "Rig Survey" SDL section

  @sdl-rig-survey
  Scenario: Rename a Rig Survey file
    When the user clicks the Rename button for the second file in the "Rig Survey" SDL section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Rig Survey" SDL section shows the file renamed to "TESTING DEMO"
