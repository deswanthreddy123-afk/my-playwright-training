Feature: Whipstock Overview file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Drilling Engineering > 6.250 (in) Section tab >
  #             Whipstock Overview section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections button, the Import / Editor toggle and the Mark as Completed toggle
  # are not touched.

  Background:
    Given the user opens Drilling Engineering for Whipstock Overview
    And the user selects the "6.250 (in) Section" tab for Whipstock Overview
    And the user expands the Whipstock Overview panel

  @whipstock-overview
  Scenario: Delete all existing Whipstock Overview files
    Then the user deletes all existing Whipstock Overview files

  @whipstock-overview
  Scenario: Upload a file to the Whipstock Overview panel
    When the user uploads a file to Whipstock Overview

  @whipstock-overview
  Scenario: Cancel deleting a Whipstock Overview file
    Then the user cancels the Whipstock Overview delete action

  @whipstock-overview
  Scenario: Confirm deleting a Whipstock Overview file
    Then the user confirms the Whipstock Overview delete action

  @whipstock-overview
  Scenario: Upload a second Whipstock Overview file
    Then the user uploads a second file to Whipstock Overview

  @whipstock-overview
  Scenario: Upload a Whipstock Overview file to Schematic
    Then the user uploads a Whipstock Overview file to Schematic

  @whipstock-overview
  Scenario: Download the Whipstock Overview file
    When the user uploads a file to Whipstock Overview
    Then the user downloads the Whipstock Overview file

  @whipstock-overview
  Scenario: Cancel overwriting a Whipstock Overview file
    When the user attempts to overwrite the Whipstock Overview file
    Then the user cancels the Whipstock Overview overwrite action

  @whipstock-overview
  Scenario: Overwrite a Whipstock Overview file
    When the user attempts to overwrite the Whipstock Overview file
    Then the user overwrites the Whipstock Overview file

  @whipstock-overview
  Scenario: Rename a Whipstock Overview file
    When the user clicks the Rename button for the second Whipstock Overview file to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the Whipstock Overview file is renamed to "TESTING DEMO"
