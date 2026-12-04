Feature: Document Library File Repository file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Document Library > File Repository section
  # Upload file: testdata/Testing.jpg
  # The existing files in the table, the Select menu's Replace Document, Mark Verified and
  # Reject, and Mark as Completed are not touched.

  Background:
    Given the user opens the Document Library File Repository
    And the user expands the File Repository panel

  @file-repository
  Scenario: Delete an existing File Repository file
    Then the user deletes an existing file in the File Repository

  @file-repository
  Scenario: Upload a file to the File Repository panel
    When the user uploads a file to the File Repository

  @file-repository
  Scenario: Cancel deleting a File Repository file
    Then the user cancels the delete action in the File Repository

  @file-repository
  Scenario: Confirm deleting a File Repository file
    Then the user confirms the delete action in the File Repository

  @file-repository
  Scenario: Upload a second File Repository file
    Then the user uploads a second file to the File Repository

  @file-repository
  Scenario: Upload a File Repository file to Schematic
    Then the user uploads a file to Schematic from the File Repository

  @file-repository
  Scenario: Download the File Repository file
    When the user uploads a file to the File Repository
    Then the user downloads the file from the File Repository

  @file-repository
  Scenario: Cancel overwriting a File Repository file
    When the user attempts to overwrite the file in the File Repository
    Then the user cancels the overwrite action in the File Repository

  @file-repository
  Scenario: Overwrite a File Repository file
    When the user attempts to overwrite the file in the File Repository
    Then the user overwrites the file in the File Repository

  @file-repository
  Scenario: Rename a File Repository file
    When the user clicks Edit for the second file in the File Repository to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the File Repository row
    And the user saves the new file name in the File Repository
    Then the File Repository shows the file renamed to "TESTING DEMO"

  @file-repository
  Scenario: Reject a File Repository file
    When the user clicks the Select dropdown and chooses Reject for the file in the File Repository
    Then the File Repository shows the file as Rejected

  @file-repository
  Scenario: Mark a File Repository file as verified without a tag
    When the user clicks the Select dropdown and chooses Mark Verified for the untagged file in the File Repository
    Then the File Repository shows the tag required error

  @file-repository
  Scenario: Tag a File Repository file and mark it as verified
    When the user uploads a file to the File Repository
    And the user selects the "Anti-Collision" tag in the File Repository tag dropdown
    And the user clicks the Select dropdown and chooses Mark Verified for the tagged file in the File Repository
    Then the File Repository shows the file as Verified
