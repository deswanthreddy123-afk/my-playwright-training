Feature: Well Details Meeting Notes

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Well Details > Meeting Notes section
  # The panel has two sub-sections, Import and Editor, and opens in Editor mode.
  # Import: the file scenarios below, with testdata/Testing.jpg. The Meeting Actions table
  # (Add Row) and Mark as Completed are not touched.
  # Editor: the same Kannada text, save and translate scenario as Section Objectives and KPIs.
  # Existing text in the editor is deleted (and that deletion saved) before the new text is entered.

  Background:
    Given the user opens Well Details for the Meeting Notes section
    And the user expands the Meeting Notes panel

  Rule: Import

    Background:
      Given the user switches the Meeting Notes panel to Import

    @meeting-notes @meeting-notes-import
    Scenario: Delete all existing Meeting Notes files
      Then the user deletes all existing files in the Meeting Notes panel

    @meeting-notes @meeting-notes-import
    Scenario: Upload a file to the Meeting Notes panel`9876
      When the user uploads a file to the Meeting Notes panel

    @meeting-notes @meeting-notes-import
    Scenario: Cancel deleting a Meeting Notes file
      Then the user cancels the delete action in the Meeting Notes panel

    @meeting-notes @meeting-notes-import
    Scenario: Confirm deleting a Meeting Notes file
      Then the user confirms the delete action in the Meeting Notes panel

    @meeting-notes @meeting-notes-import
    Scenario: Upload a second Meeting Notes file
      Then the user uploads a second file to the Meeting Notes panel

    @meeting-notes @meeting-notes-import
    Scenario: Upload a Meeting Notes file to Schematic
      Then the user uploads a file to Schematic from the Meeting Notes panel

    @meeting-notes @meeting-notes-import
    Scenario: Download the Meeting Notes file
      When the user uploads a file to the Meeting Notes panel
      Then the user downloads the file from the Meeting Notes panel

    @meeting-notes @meeting-notes-import
    Scenario: Cancel overwriting a Meeting Notes file
      When the user attempts to overwrite the file in the Meeting Notes panel
      Then the user cancels the overwrite action in the Meeting Notes panel

    @meeting-notes @meeting-notes-import
    Scenario: Overwrite a Meeting Notes file
      When the user attempts to overwrite the file in the Meeting Notes panel
      Then the user overwrites the file in the Meeting Notes panel

    @meeting-notes @meeting-notes-import
    Scenario: Rename a Meeting Notes file
      When the user clicks the Rename button for the second file in the Meeting Notes panel to rename it to "TESTING DEMO"
      And the user changes the file name to "TESTING DEMO" in the Rename File dialog
      And the user clicks Save in the Rename File dialog
      Then the Meeting Notes panel shows the file renamed to "TESTING DEMO"

  Rule: Editor

    Background:
      Given the user switches the Meeting Notes panel to Editor

    @meeting-notes @meeting-notes-editor
    Scenario: Enter the Kannada text in the Meeting Notes editor, save it and translate it
      When the user enters "ಪೆದ್ದಿರೆಡ್ಡಿ ದೇಶವಂತ್ ರೆಡ್ಡಿ" in the Meeting Notes editor
      And the user clicks the empty area to save the Meeting Notes text
      And the user clicks Translate in the Meeting Notes editor
      Then the Meeting Notes editor shows the text translated to English
      When the user reopens the Meeting Notes panel from the saved design
      Then the saved text is shown in the Meeting Notes editor
