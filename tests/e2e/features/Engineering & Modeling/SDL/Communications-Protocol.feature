Feature: SDL Communications Protocol file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > SDL > Communications Protocol section
  # Upload file: testdata/Testing.jpg
  # The delete-all scenario removes existing files. The Copy to Sections button, Import / Editor toggle
  # and Mark as Completed are not touched.

  Background:
    Given the user opens SDL for the "Communications Protocol" section
    And the user expands the "Communications Protocol" SDL section panel

  @sdl-communications-protocol
  Scenario: Delete all existing Communications Protocol files
    Then the user deletes all existing files in the "Communications Protocol" SDL section

  @sdl-communications-protocol
  Scenario: Upload a file to the Communications Protocol panel
    When the user uploads a file to the "Communications Protocol" SDL section

  @sdl-communications-protocol
  Scenario: Cancel deleting a Communications Protocol file
    Then the user cancels the delete action in the "Communications Protocol" SDL section

  @sdl-communications-protocol
  Scenario: Confirm deleting a Communications Protocol file
    Then the user confirms the delete action in the "Communications Protocol" SDL section

  @sdl-communications-protocol
  Scenario: Upload a second Communications Protocol file
    Then the user uploads a second file to the "Communications Protocol" SDL section

  @sdl-communications-protocol
  Scenario: Upload a Communications Protocol file to Schematic
    Then the user uploads a file to Schematic from the "Communications Protocol" SDL section

  @sdl-communications-protocol
  Scenario: Download the Communications Protocol file
    When the user uploads a file to the "Communications Protocol" SDL section
    Then the user downloads the file from the "Communications Protocol" SDL section

  @sdl-communications-protocol
  Scenario: Cancel overwriting a Communications Protocol file
    When the user attempts to overwrite the file in the "Communications Protocol" SDL section
    Then the user cancels the overwrite action in the "Communications Protocol" SDL section

  @sdl-communications-protocol
  Scenario: Overwrite a Communications Protocol file
    When the user attempts to overwrite the file in the "Communications Protocol" SDL section
    Then the user overwrites the file in the "Communications Protocol" SDL section

  @sdl-communications-protocol
  Scenario: Rename a Communications Protocol file
    When the user clicks the Rename button for the second file in the "Communications Protocol" SDL section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Communications Protocol" SDL section shows the file renamed to "TESTING DEMO"
