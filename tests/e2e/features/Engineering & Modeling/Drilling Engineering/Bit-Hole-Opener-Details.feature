Feature: Bit & Hole Opener Details file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Drilling Engineering > 6.250 (in) Section tab >
  #             Bit & Hole Opener Details section
  # Each Rule below is one of the section's four uploaders, with its own nine scenarios.
  # Upload file: testdata/Testing.jpg
  # The Import / Editor toggles and the Mark as Completed toggle are not touched.

  Background:
    Given the user opens Drilling Engineering for Bit & Hole Opener Details
    And the user selects the "6.250 (in) Section" tab for Bit & Hole Opener Details
    And the user expands the Bit & Hole Opener Details panel

  Rule: Bit Details

    @bit-hole-opener @bit-details
    Scenario: Delete all existing Bit Details files
      Then the user deletes all existing files in the "Bit Details" Bit & Hole Opener section

    @bit-hole-opener @bit-details
    Scenario: Upload a file to Bit Details
      When the user uploads a file to the "Bit Details" Bit & Hole Opener section

    @bit-hole-opener @bit-details
    Scenario: Cancel deleting a Bit Details file
      Then the user cancels the delete action in the "Bit Details" Bit & Hole Opener section

    @bit-hole-opener @bit-details
    Scenario: Confirm deleting a Bit Details file
      Then the user confirms the delete action in the "Bit Details" Bit & Hole Opener section

    @bit-hole-opener @bit-details
    Scenario: Upload a second Bit Details file
      Then the user uploads a second file to the "Bit Details" Bit & Hole Opener section

    @bit-hole-opener @bit-details
    Scenario: Upload a Bit Details file to Schematic
      Then the user uploads a file to Schematic from the "Bit Details" Bit & Hole Opener section

    @bit-hole-opener @bit-details
    Scenario: Download the Bit Details file
      When the user uploads a file to the "Bit Details" Bit & Hole Opener section
      Then the user downloads the file from the "Bit Details" Bit & Hole Opener section

    @bit-hole-opener @bit-details
    Scenario: Cancel overwriting a Bit Details file
      When the user attempts to overwrite the file in the "Bit Details" Bit & Hole Opener section
      Then the user cancels the overwrite action in the "Bit Details" Bit & Hole Opener section

    @bit-hole-opener @bit-details
    Scenario: Overwrite a Bit Details file
      When the user attempts to overwrite the file in the "Bit Details" Bit & Hole Opener section
      Then the user overwrites the file in the "Bit Details" Bit & Hole Opener section

    @bit-hole-opener @bit-details
    Scenario: Rename a Bit Details file
      When the user clicks the Rename button for the second file in the "Bit Details" Bit & Hole Opener section to rename it to "TESTING DEMO"
      And the user changes the file name to "TESTING DEMO" in the Rename File dialog
      And the user clicks Save in the Rename File dialog
      Then the "Bit Details" Bit & Hole Opener section shows the file renamed to "TESTING DEMO"

  Rule: Offset Bit Run

    @bit-hole-opener @offset-bit-run
    Scenario: Delete all existing Offset Bit Run files
      Then the user deletes all existing files in the "Offset Bit Run" Bit & Hole Opener section

    @bit-hole-opener @offset-bit-run
    Scenario: Upload a file to Offset Bit Run
      When the user uploads a file to the "Offset Bit Run" Bit & Hole Opener section

    @bit-hole-opener @offset-bit-run
    Scenario: Cancel deleting an Offset Bit Run file
      Then the user cancels the delete action in the "Offset Bit Run" Bit & Hole Opener section

    @bit-hole-opener @offset-bit-run
    Scenario: Confirm deleting an Offset Bit Run file
      Then the user confirms the delete action in the "Offset Bit Run" Bit & Hole Opener section

    @bit-hole-opener @offset-bit-run
    Scenario: Upload a second Offset Bit Run file
      Then the user uploads a second file to the "Offset Bit Run" Bit & Hole Opener section

    @bit-hole-opener @offset-bit-run
    Scenario: Upload an Offset Bit Run file to Schematic
      Then the user uploads a file to Schematic from the "Offset Bit Run" Bit & Hole Opener section

    @bit-hole-opener @offset-bit-run
    Scenario: Download the Offset Bit Run file
      When the user uploads a file to the "Offset Bit Run" Bit & Hole Opener section
      Then the user downloads the file from the "Offset Bit Run" Bit & Hole Opener section

    @bit-hole-opener @offset-bit-run
    Scenario: Cancel overwriting an Offset Bit Run file
      When the user attempts to overwrite the file in the "Offset Bit Run" Bit & Hole Opener section
      Then the user cancels the overwrite action in the "Offset Bit Run" Bit & Hole Opener section

    @bit-hole-opener @offset-bit-run
    Scenario: Overwrite an Offset Bit Run file
      When the user attempts to overwrite the file in the "Offset Bit Run" Bit & Hole Opener section
      Then the user overwrites the file in the "Offset Bit Run" Bit & Hole Opener section

    @bit-hole-opener @offset-bit-run
    Scenario: Rename an Offset Bit Run file
      When the user clicks the Rename button for the second file in the "Offset Bit Run" Bit & Hole Opener section to rename it to "TESTING DEMO"
      And the user changes the file name to "TESTING DEMO" in the Rename File dialog
      And the user clicks Save in the Rename File dialog
      Then the "Offset Bit Run" Bit & Hole Opener section shows the file renamed to "TESTING DEMO"

  Rule: Sparta Summary

    @bit-hole-opener @sparta-summary
    Scenario: Delete all existing Sparta Summary files
      Then the user deletes all existing files in the "Sparta Summary" Bit & Hole Opener section

    @bit-hole-opener @sparta-summary
    Scenario: Upload a file to Sparta Summary
      When the user uploads a file to the "Sparta Summary" Bit & Hole Opener section

    @bit-hole-opener @sparta-summary
    Scenario: Cancel deleting a Sparta Summary file
      Then the user cancels the delete action in the "Sparta Summary" Bit & Hole Opener section

    @bit-hole-opener @sparta-summary
    Scenario: Confirm deleting a Sparta Summary file
      Then the user confirms the delete action in the "Sparta Summary" Bit & Hole Opener section

    @bit-hole-opener @sparta-summary
    Scenario: Upload a second Sparta Summary file
      Then the user uploads a second file to the "Sparta Summary" Bit & Hole Opener section

    @bit-hole-opener @sparta-summary
    Scenario: Upload a Sparta Summary file to Schematic
      Then the user uploads a file to Schematic from the "Sparta Summary" Bit & Hole Opener section

    @bit-hole-opener @sparta-summary
    Scenario: Download the Sparta Summary file
      When the user uploads a file to the "Sparta Summary" Bit & Hole Opener section
      Then the user downloads the file from the "Sparta Summary" Bit & Hole Opener section

    @bit-hole-opener @sparta-summary
    Scenario: Cancel overwriting a Sparta Summary file
      When the user attempts to overwrite the file in the "Sparta Summary" Bit & Hole Opener section
      Then the user cancels the overwrite action in the "Sparta Summary" Bit & Hole Opener section

    @bit-hole-opener @sparta-summary
    Scenario: Overwrite a Sparta Summary file
      When the user attempts to overwrite the file in the "Sparta Summary" Bit & Hole Opener section
      Then the user overwrites the file in the "Sparta Summary" Bit & Hole Opener section

    @bit-hole-opener @sparta-summary
    Scenario: Rename a Sparta Summary file
      When the user clicks the Rename button for the second file in the "Sparta Summary" Bit & Hole Opener section to rename it to "TESTING DEMO"
      And the user changes the file name to "TESTING DEMO" in the Rename File dialog
      And the user clicks Save in the Rename File dialog
      Then the "Sparta Summary" Bit & Hole Opener section shows the file renamed to "TESTING DEMO"

  Rule: Reamer Design

    @bit-hole-opener @reamer-design
    Scenario: Delete all existing Reamer Design files
      Then the user deletes all existing files in the "Reamer Design" Bit & Hole Opener section

    @bit-hole-opener @reamer-design
    Scenario: Upload a file to Reamer Design
      When the user uploads a file to the "Reamer Design" Bit & Hole Opener section

    @bit-hole-opener @reamer-design
    Scenario: Cancel deleting a Reamer Design file
      Then the user cancels the delete action in the "Reamer Design" Bit & Hole Opener section

    @bit-hole-opener @reamer-design
    Scenario: Confirm deleting a Reamer Design file
      Then the user confirms the delete action in the "Reamer Design" Bit & Hole Opener section

    @bit-hole-opener @reamer-design
    Scenario: Upload a second Reamer Design file
      Then the user uploads a second file to the "Reamer Design" Bit & Hole Opener section

    @bit-hole-opener @reamer-design
    Scenario: Upload a Reamer Design file to Schematic
      Then the user uploads a file to Schematic from the "Reamer Design" Bit & Hole Opener section

    @bit-hole-opener @reamer-design
    Scenario: Download the Reamer Design file
      When the user uploads a file to the "Reamer Design" Bit & Hole Opener section
      Then the user downloads the file from the "Reamer Design" Bit & Hole Opener section

    @bit-hole-opener @reamer-design
    Scenario: Cancel overwriting a Reamer Design file
      When the user attempts to overwrite the file in the "Reamer Design" Bit & Hole Opener section
      Then the user cancels the overwrite action in the "Reamer Design" Bit & Hole Opener section

    @bit-hole-opener @reamer-design
    Scenario: Overwrite a Reamer Design file
      When the user attempts to overwrite the file in the "Reamer Design" Bit & Hole Opener section
      Then the user overwrites the file in the "Reamer Design" Bit & Hole Opener section

    @bit-hole-opener @reamer-design
    Scenario: Rename a Reamer Design file
      When the user clicks the Rename button for the second file in the "Reamer Design" Bit & Hole Opener section to rename it to "TESTING DEMO"
      And the user changes the file name to "TESTING DEMO" in the Rename File dialog
      And the user clicks Save in the Rename File dialog
      Then the "Reamer Design" Bit & Hole Opener section shows the file renamed to "TESTING DEMO"
