Feature: CF Plot / Ladder Plot / TC Plot file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Section: CF Plot/Ladder Plot/TC Plot panel, scoped by subsection name
  # Upload file: testdata/Testing.jpg

  Background:
    Given the user opens the Deswanth Design for CF Ladder TC Plot
    And the user expands the CF Plot panel

  @cf-plot
  Scenario: Delete all existing CF Plot files
    Then the user deletes all existing CF Plot files

  @cf-plot
  Scenario: Upload a file to CF Plot
    When the user uploads a file to CF Plot

  @cf-plot
  Scenario: Cancel deleting a CF Plot file
    Then the user cancels the CF Plot delete action

  @cf-plot
  Scenario: Confirm deleting a CF Plot file
    Then the user confirms the CF Plot delete action

  @cf-plot
  Scenario: Upload a second CF Plot file
    Then the user uploads a second file to CF Plot

  @cf-plot
  Scenario: Download the CF Plot file
    When the user uploads a file to CF Plot
    Then the user downloads the CF Plot file

  @cf-plot
  Scenario: Cancel overwriting a CF Plot file
    When the user attempts to overwrite the CF Plot file
    Then the user cancels the CF Plot overwrite action

  @cf-plot
  Scenario: Overwrite a CF Plot file
    When the user attempts to overwrite the CF Plot file
    Then the user overwrites the CF Plot file

  @cf-plot
  Scenario: Rename a CF Plot file
    When the user clicks the Rename button for the second CF Plot file to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the CF Plot file is renamed to "TESTING DEMO"

  @ladder-plot
  Scenario: Delete all existing Ladder Plot files
    Then the user deletes all existing Ladder Plot files

  @ladder-plot
  Scenario: Upload a file to Ladder Plot
    When the user uploads a file to Ladder Plot

  @ladder-plot
  Scenario: Cancel deleting a Ladder Plot file
    Then the user cancels the Ladder Plot delete action

  @ladder-plot
  Scenario: Confirm deleting a Ladder Plot file
    Then the user confirms the Ladder Plot delete action

  @ladder-plot
  Scenario: Upload a second Ladder Plot file
    Then the user uploads a second file to Ladder Plot

  @ladder-plot
  Scenario: Download the Ladder Plot file
    When the user uploads a file to Ladder Plot
    Then the user downloads the Ladder Plot file

  @ladder-plot
  Scenario: Cancel overwriting a Ladder Plot file
    When the user attempts to overwrite the Ladder Plot file
    Then the user cancels the Ladder Plot overwrite action

  @ladder-plot
  Scenario: Overwrite a Ladder Plot file
    When the user attempts to overwrite the Ladder Plot file
    Then the user overwrites the Ladder Plot file

  @ladder-plot
  Scenario: Rename a Ladder Plot file
    When the user clicks the Rename button for the second Ladder Plot file to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the Ladder Plot file is renamed to "TESTING DEMO"

  @tc-plot
  Scenario: Delete all existing TC Plot files
    Then the user deletes all existing TC Plot files

  @tc-plot
  Scenario: Upload a file to TC Plot
    When the user uploads a file to TC Plot

  @tc-plot
  Scenario: Cancel deleting a TC Plot file
    Then the user cancels the TC Plot delete action

  @tc-plot
  Scenario: Confirm deleting a TC Plot file
    Then the user confirms the TC Plot delete action

  @tc-plot
  Scenario: Upload a second TC Plot file
    Then the user uploads a second file to TC Plot

  @tc-plot
  Scenario: Download the TC Plot file
    When the user uploads a file to TC Plot
    Then the user downloads the TC Plot file

  @tc-plot
  Scenario: Cancel overwriting a TC Plot file
    When the user attempts to overwrite the TC Plot file
    Then the user cancels the TC Plot overwrite action

  @tc-plot
  Scenario: Overwrite a TC Plot file
    When the user attempts to overwrite the TC Plot file
    Then the user overwrites the TC Plot file

  # Ladder Plot and TC Plot share one file list on the server, so TC Plot needs its own name.
  @tc-plot
  Scenario: Rename a TC Plot file
    When the user clicks the Rename button for the second TC Plot file to rename it to "TESTING DEMO TC"
    And the user changes the file name to "TESTING DEMO TC" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the TC Plot file is renamed to "TESTING DEMO TC"
