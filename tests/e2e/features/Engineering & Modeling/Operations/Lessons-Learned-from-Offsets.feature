Feature: Operations Lessons Learned from Offsets file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Operations > 6.250 (in) Section tab >
  #             Lessons Learned from Offsets section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections / Copy to Domains buttons, the Import / Editor toggle and the
  # Mark as Completed toggle are not touched.

  Background:
    Given the user opens Operations for the "Lessons Learned from Offsets" section
    And the user selects the "6.250 (in) Section" tab for the "Lessons Learned from Offsets" Operations section
    And the user expands the "Lessons Learned from Offsets" Operations section panel

  @operations-lessons-learned
  Scenario: Delete all existing Lessons Learned from Offsets files
    Then the user deletes all existing files in the "Lessons Learned from Offsets" Operations section

  @operations-lessons-learned
  Scenario: Upload a file to the Lessons Learned from Offsets panel
    When the user uploads a file to the "Lessons Learned from Offsets" Operations section

  @operations-lessons-learned
  Scenario: Cancel deleting a Lessons Learned from Offsets file
    Then the user cancels the delete action in the "Lessons Learned from Offsets" Operations section

  @operations-lessons-learned
  Scenario: Confirm deleting a Lessons Learned from Offsets file
    Then the user confirms the delete action in the "Lessons Learned from Offsets" Operations section

  @operations-lessons-learned
  Scenario: Upload a second Lessons Learned from Offsets file
    Then the user uploads a second file to the "Lessons Learned from Offsets" Operations section

  @operations-lessons-learned
  Scenario: Upload a Lessons Learned from Offsets file to Schematic
    Then the user uploads a file to Schematic from the "Lessons Learned from Offsets" Operations section

  @operations-lessons-learned
  Scenario: Download the Lessons Learned from Offsets file
    When the user uploads a file to the "Lessons Learned from Offsets" Operations section
    Then the user downloads the file from the "Lessons Learned from Offsets" Operations section

  @operations-lessons-learned
  Scenario: Cancel overwriting a Lessons Learned from Offsets file
    When the user attempts to overwrite the file in the "Lessons Learned from Offsets" Operations section
    Then the user cancels the overwrite action in the "Lessons Learned from Offsets" Operations section

  @operations-lessons-learned
  Scenario: Overwrite a Lessons Learned from Offsets file
    When the user attempts to overwrite the file in the "Lessons Learned from Offsets" Operations section
    Then the user overwrites the file in the "Lessons Learned from Offsets" Operations section

  @operations-lessons-learned
  Scenario: Rename a Lessons Learned from Offsets file
    When the user clicks the Rename button for the second file in the "Lessons Learned from Offsets" Operations section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Lessons Learned from Offsets" Operations section shows the file renamed to "TESTING DEMO"
