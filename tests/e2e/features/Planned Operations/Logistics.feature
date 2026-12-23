Feature: Planned Operations Logistics

  # The Import delete-all scenario removes every existing file in Logistics.
  # The Schematic-reference scenario is an ordinary upload, not a transfer.
  # The Editor scenario replaces existing text before saving and translating.

  Background:
    Given the user opens Planned Operations for Logistics
    And the user expands the Logistics panel

  Rule: Import

    Background:
      Given the user switches the Logistics panel to Import

    @logistics @logistics-import
    Scenario: Delete all existing Logistics files
      Then the user deletes all existing files in the Logistics panel

    @logistics @logistics-import
    Scenario: Upload a file to the Logistics panel
      When the user uploads a file to the Logistics panel

    @logistics @logistics-import
    Scenario: Cancel deleting a Logistics file
      Then the user cancels deleting a file in the Logistics panel

    @logistics @logistics-import
    Scenario: Confirm deleting a Logistics file
      Then the user confirms deleting a file in the Logistics panel

    @logistics @logistics-import
    Scenario: Upload a second Logistics file
      Then the user uploads a second file to the Logistics panel

    @logistics @logistics-import
    Scenario: Upload a Logistics file using the 3D Plot Schematic reference behavior
      When the user uploads a file to the Logistics panel

    @logistics @logistics-import
    Scenario: Download the Logistics file
      When the user uploads a file to the Logistics panel
      Then the user downloads the file from the Logistics panel

    @logistics @logistics-import
    Scenario: Cancel overwriting a Logistics file
      When the user attempts to overwrite the file in the Logistics panel
      Then the user cancels overwriting the file in the Logistics panel

    @logistics @logistics-import
    Scenario: Overwrite a Logistics file
      When the user attempts to overwrite the file in the Logistics panel
      Then the user overwrites the file in the Logistics panel

    @logistics @logistics-import
    Scenario: Rename a Logistics file
      When the user starts renaming the second Logistics file to "planned-logistics-renamed"
      And the user changes the file name to "planned-logistics-renamed" in the Rename File dialog
      And the user clicks Save in the Rename File dialog
      Then the Logistics file is renamed to "planned-logistics-renamed"

  Rule: Editor

    Background:
      Given the user switches the Logistics panel to Editor

    @logistics @logistics-editor
    Scenario: Enter Kannada text in the Logistics editor, save it and translate it
      When the user enters "ಪೆದ್ದಿರೆಡ್ಡಿ ದೇಶವಂತ್ ರೆಡ್ಡಿ" in the Logistics editor
      And the user clicks the empty area to save the Logistics text
      And the user clicks Translate in the Logistics editor
      Then the Logistics editor shows the text translated to English
      When the user reopens the Logistics panel from the saved design
      Then the saved text is shown in the Logistics editor
