Feature: Well Details Basis of Design file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Well Details > Basis of Design section
  # Upload file: C:\Users\Deswanth.Reddy\Downloads\VRental-receipt-VR-107-98.pdf
  # (the panel only accepts PDF files, and this path is used for this section only)
  # The delete-all scenario removes existing files. The Import / Editor toggle and Mark as Completed are not touched.

  Background:
    Given the user opens Well Details for the Basis of Design section
    And the user expands the Basis of Design panel

  @basis-of-design
  Scenario: Delete all existing Basis of Design files
    Then the user deletes all existing files in the Basis of Design panel

  @basis-of-design
  Scenario: Upload a PDF file to the Basis of Design panel
    When the user uploads a PDF file to the Basis of Design panel

  @basis-of-design
  Scenario: Cancel deleting a Basis of Design file
    Then the user cancels the delete action in the Basis of Design panel

  @basis-of-design
  Scenario: Confirm deleting a Basis of Design file
    Then the user confirms the delete action in the Basis of Design panel

  @basis-of-design
  Scenario: Upload a second Basis of Design file
    Then the user uploads a second PDF file to the Basis of Design panel

  @basis-of-design
  Scenario: Upload a Basis of Design file to Schematic
    Then the user uploads a PDF file to Schematic from the Basis of Design panel

  @basis-of-design
  Scenario: Download the Basis of Design file
    When the user uploads a PDF file to the Basis of Design panel
    Then the user downloads the PDF file from the Basis of Design panel

  @basis-of-design
  Scenario: Cancel overwriting a Basis of Design file
    When the user attempts to overwrite the PDF file in the Basis of Design panel
    Then the user cancels the overwrite action in the Basis of Design panel

  @basis-of-design
  Scenario: Overwrite a Basis of Design file
    When the user attempts to overwrite the PDF file in the Basis of Design panel
    Then the user overwrites the PDF file in the Basis of Design panel

  @basis-of-design
  Scenario: Rename a Basis of Design file
    When the user clicks the Rename button for the second PDF file in the Basis of Design panel to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the Basis of Design panel shows the PDF file renamed to "TESTING DEMO"
