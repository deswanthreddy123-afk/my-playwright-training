Feature: SDL Radiation Compliance file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > SDL > Radiation Compliance section
  # Upload file: testdata/Testing.jpg
  # The delete-all scenario removes existing files. The Copy to Sections button, Import / Editor toggle
  # and Mark as Completed are not touched.

  Background:
    Given the user opens SDL for the "Radiation Compliance" section
    And the user expands the "Radiation Compliance" SDL section panel

  @sdl-radiation-compliance
  Scenario: Delete all existing Radiation Compliance files
    Then the user deletes all existing files in the "Radiation Compliance" SDL section

  @sdl-radiation-compliance
  Scenario: Upload a file to the Radiation Compliance panel
    When the user uploads a file to the "Radiation Compliance" SDL section

  @sdl-radiation-compliance
  Scenario: Cancel deleting a Radiation Compliance file
    Then the user cancels the delete action in the "Radiation Compliance" SDL section

  @sdl-radiation-compliance
  Scenario: Confirm deleting a Radiation Compliance file
    Then the user confirms the delete action in the "Radiation Compliance" SDL section

  @sdl-radiation-compliance
  Scenario: Upload a second Radiation Compliance file
    Then the user uploads a second file to the "Radiation Compliance" SDL section

  @sdl-radiation-compliance
  Scenario: Upload a Radiation Compliance file to Schematic
    Then the user uploads a file to Schematic from the "Radiation Compliance" SDL section

  @sdl-radiation-compliance
  Scenario: Download the Radiation Compliance file
    When the user uploads a file to the "Radiation Compliance" SDL section
    Then the user downloads the file from the "Radiation Compliance" SDL section

  @sdl-radiation-compliance
  Scenario: Cancel overwriting a Radiation Compliance file
    When the user attempts to overwrite the file in the "Radiation Compliance" SDL section
    Then the user cancels the overwrite action in the "Radiation Compliance" SDL section

  @sdl-radiation-compliance
  Scenario: Overwrite a Radiation Compliance file
    When the user attempts to overwrite the file in the "Radiation Compliance" SDL section
    Then the user overwrites the file in the "Radiation Compliance" SDL section

  @sdl-radiation-compliance
  Scenario: Rename a Radiation Compliance file
    When the user clicks the Rename button for the second file in the "Radiation Compliance" SDL section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Radiation Compliance" SDL section shows the file renamed to "TESTING DEMO"
