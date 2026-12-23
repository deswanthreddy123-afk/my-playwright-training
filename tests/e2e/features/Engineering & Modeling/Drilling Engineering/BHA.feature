Feature: BHA file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Drilling Engineering > 6.250 (in) Section tab > BHA section
  # Each Rule below is one of the section's three uploaders, with its own nine scenarios.
  # Upload file: testdata/Testing.jpg
  # The Import / Editor toggles and the Mark as Completed toggle are not touched.

  Background:
    Given the user opens Drilling Engineering for BHA
    And the user selects the "6.250 (in) Section" tab for BHA
    And the user expands the BHA panel

  Rule: BHA Tally

    @bha @bha-tally
    Scenario: Delete all existing BHA Tally files
      Then the user deletes all existing files in the "BHA Tally" BHA section

    @bha @bha-tally
    Scenario: Upload a file to BHA Tally
      When the user uploads a file to the "BHA Tally" BHA section

    @bha @bha-tally
    Scenario: Cancel deleting a BHA Tally file
      Then the user cancels the delete action in the "BHA Tally" BHA section

    @bha @bha-tally
    Scenario: Confirm deleting a BHA Tally file
      Then the user confirms the delete action in the "BHA Tally" BHA section

    @bha @bha-tally
    Scenario: Upload a second BHA Tally file
      Then the user uploads a second file to the "BHA Tally" BHA section

    @bha @bha-tally
    Scenario: Upload a BHA Tally file to Schematic
      Then the user uploads a file to Schematic from the "BHA Tally" BHA section

    @bha @bha-tally
    Scenario: Download the BHA Tally file
      When the user uploads a file to the "BHA Tally" BHA section
      Then the user downloads the file from the "BHA Tally" BHA section

    @bha @bha-tally
    Scenario: Cancel overwriting a BHA Tally file
      When the user attempts to overwrite the file in the "BHA Tally" BHA section
      Then the user cancels the overwrite action in the "BHA Tally" BHA section

    @bha @bha-tally
    Scenario: Overwrite a BHA Tally file
      When the user attempts to overwrite the file in the "BHA Tally" BHA section
      Then the user overwrites the file in the "BHA Tally" BHA section

    @bha @bha-tally
    Scenario: Rename a BHA Tally file
      When the user clicks the Rename button for the second file in the "BHA Tally" BHA section to rename it to "TESTING DEMO"
      And the user changes the file name to "TESTING DEMO" in the Rename File dialog
      And the user clicks Save in the Rename File dialog
      Then the "BHA Tally" BHA section shows the file renamed to "TESTING DEMO"

  Rule: Steering Requirements

    @bha @steering-requirements
    Scenario: Delete all existing Steering Requirements files
      Then the user deletes all existing files in the "Steering Requirements" BHA section

    @bha @steering-requirements
    Scenario: Upload a file to Steering Requirements
      When the user uploads a file to the "Steering Requirements" BHA section

    @bha @steering-requirements
    Scenario: Cancel deleting a Steering Requirements file
      Then the user cancels the delete action in the "Steering Requirements" BHA section

    @bha @steering-requirements
    Scenario: Confirm deleting a Steering Requirements file
      Then the user confirms the delete action in the "Steering Requirements" BHA section

    @bha @steering-requirements
    Scenario: Upload a second Steering Requirements file
      Then the user uploads a second file to the "Steering Requirements" BHA section

    @bha @steering-requirements
    Scenario: Upload a Steering Requirements file to Schematic
      Then the user uploads a file to Schematic from the "Steering Requirements" BHA section

    @bha @steering-requirements
    Scenario: Download the Steering Requirements file
      When the user uploads a file to the "Steering Requirements" BHA section
      Then the user downloads the file from the "Steering Requirements" BHA section

    @bha @steering-requirements
    Scenario: Cancel overwriting a Steering Requirements file
      When the user attempts to overwrite the file in the "Steering Requirements" BHA section
      Then the user cancels the overwrite action in the "Steering Requirements" BHA section

    @bha @steering-requirements
    Scenario: Overwrite a Steering Requirements file
      When the user attempts to overwrite the file in the "Steering Requirements" BHA section
      Then the user overwrites the file in the "Steering Requirements" BHA section

    @bha @steering-requirements
    Scenario: Rename a Steering Requirements file
      When the user clicks the Rename button for the second file in the "Steering Requirements" BHA section to rename it to "TESTING DEMO"
      And the user changes the file name to "TESTING DEMO" in the Rename File dialog
      And the user clicks Save in the Rename File dialog
      Then the "Steering Requirements" BHA section shows the file renamed to "TESTING DEMO"

  Rule: BHA Modeling

    @bha @bha-modeling
    Scenario: Delete all existing BHA Modeling files
      Then the user deletes all existing files in the "BHA Modeling" BHA section

    @bha @bha-modeling
    Scenario: Upload a file to BHA Modeling
      When the user uploads a file to the "BHA Modeling" BHA section

    @bha @bha-modeling
    Scenario: Cancel deleting a BHA Modeling file
      Then the user cancels the delete action in the "BHA Modeling" BHA section

    @bha @bha-modeling
    Scenario: Confirm deleting a BHA Modeling file
      Then the user confirms the delete action in the "BHA Modeling" BHA section

    @bha @bha-modeling
    Scenario: Upload a second BHA Modeling file
      Then the user uploads a second file to the "BHA Modeling" BHA section

    @bha @bha-modeling
    Scenario: Upload a BHA Modeling file to Schematic
      Then the user uploads a file to Schematic from the "BHA Modeling" BHA section

    @bha @bha-modeling
    Scenario: Download the BHA Modeling file
      When the user uploads a file to the "BHA Modeling" BHA section
      Then the user downloads the file from the "BHA Modeling" BHA section

    @bha @bha-modeling
    Scenario: Cancel overwriting a BHA Modeling file
      When the user attempts to overwrite the file in the "BHA Modeling" BHA section
      Then the user cancels the overwrite action in the "BHA Modeling" BHA section

    @bha @bha-modeling
    Scenario: Overwrite a BHA Modeling file
      When the user attempts to overwrite the file in the "BHA Modeling" BHA section
      Then the user overwrites the file in the "BHA Modeling" BHA section

    @bha @bha-modeling
    Scenario: Rename a BHA Modeling file
      When the user clicks the Rename button for the second file in the "BHA Modeling" BHA section to rename it to "TESTING DEMO"
      And the user changes the file name to "TESTING DEMO" in the Rename File dialog
      And the user clicks Save in the Rename File dialog
      Then the "BHA Modeling" BHA section shows the file renamed to "TESTING DEMO"
