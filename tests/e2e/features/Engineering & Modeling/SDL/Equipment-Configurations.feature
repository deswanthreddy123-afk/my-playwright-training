Feature: SDL Equipment Configurations file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > SDL > Equipment Configurations section
  # Upload file: testdata/Testing.jpg
  # The delete-all scenario removes existing files. The Copy to Sections button, Import / Editor toggle
  # and Mark as Completed are not touched.

  Background:
    Given the user opens SDL for the "Equipment Configurations" section
    And the user expands the "Equipment Configurations" SDL section panel

  @sdl-equipment-configurations
  Scenario: Delete all existing Equipment Configurations files
    Then the user deletes all existing files in the "Equipment Configurations" SDL section

  @sdl-equipment-configurations
  Scenario: Upload a file to the Equipment Configurations panel
    When the user uploads a file to the "Equipment Configurations" SDL section

  @sdl-equipment-configurations
  Scenario: Cancel deleting an Equipment Configurations file
    Then the user cancels the delete action in the "Equipment Configurations" SDL section

  @sdl-equipment-configurations
  Scenario: Confirm deleting an Equipment Configurations file
    Then the user confirms the delete action in the "Equipment Configurations" SDL section

  @sdl-equipment-configurations
  Scenario: Upload a second Equipment Configurations file
    Then the user uploads a second file to the "Equipment Configurations" SDL section

  @sdl-equipment-configurations
  Scenario: Upload an Equipment Configurations file to Schematic
    Then the user uploads a file to Schematic from the "Equipment Configurations" SDL section

  @sdl-equipment-configurations
  Scenario: Download the Equipment Configurations file
    When the user uploads a file to the "Equipment Configurations" SDL section
    Then the user downloads the file from the "Equipment Configurations" SDL section

  @sdl-equipment-configurations
  Scenario: Cancel overwriting an Equipment Configurations file
    When the user attempts to overwrite the file in the "Equipment Configurations" SDL section
    Then the user cancels the overwrite action in the "Equipment Configurations" SDL section

  @sdl-equipment-configurations
  Scenario: Overwrite an Equipment Configurations file
    When the user attempts to overwrite the file in the "Equipment Configurations" SDL section
    Then the user overwrites the file in the "Equipment Configurations" SDL section

  @sdl-equipment-configurations
  Scenario: Rename an Equipment Configurations file
    When the user clicks the Rename button for the second file in the "Equipment Configurations" SDL section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Equipment Configurations" SDL section shows the file renamed to "TESTING DEMO"
