Feature: Subsurface Lessons Learned from Offsets file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Subsurface > 6.250 (in) Section tab >
  #             Lessons Learned from Offsets section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections / Copy to Domains buttons, the Import / Editor toggle and the
  # Mark as Completed toggle are not touched.

  Background:
    Given the user opens Subsurface for Lessons Learned from Offsets
    And the user selects the "6.250 (in) Section" tab for Subsurface Lessons Learned from Offsets
    And the user expands the Subsurface Lessons Learned from Offsets panel

  @subsurface-lessons-learned
  Scenario: Delete all existing Lessons Learned from Offsets files
    Then the user deletes all existing Subsurface Lessons Learned from Offsets files

  @subsurface-lessons-learned
  Scenario: Upload a file to the Lessons Learned from Offsets panel
    When the user uploads a file to Subsurface Lessons Learned from Offsets

  @subsurface-lessons-learned
  Scenario: Cancel deleting a Lessons Learned from Offsets file
    Then the user cancels the Subsurface Lessons Learned from Offsets delete action

  @subsurface-lessons-learned
  Scenario: Confirm deleting a Lessons Learned from Offsets file
    Then the user confirms the Subsurface Lessons Learned from Offsets delete action

  @subsurface-lessons-learned
  Scenario: Upload a second Lessons Learned from Offsets file
    Then the user uploads a second file to Subsurface Lessons Learned from Offsets

  @subsurface-lessons-learned
  Scenario: Upload a Lessons Learned from Offsets file to Schematic
    Then the user uploads a Subsurface Lessons Learned from Offsets file to Schematic

  @subsurface-lessons-learned
  Scenario: Download the Lessons Learned from Offsets file
    When the user uploads a file to Subsurface Lessons Learned from Offsets
    Then the user downloads the Subsurface Lessons Learned from Offsets file

  @subsurface-lessons-learned
  Scenario: Cancel overwriting a Lessons Learned from Offsets file
    When the user attempts to overwrite the Subsurface Lessons Learned from Offsets file
    Then the user cancels the Subsurface Lessons Learned from Offsets overwrite action

  @subsurface-lessons-learned
  Scenario: Overwrite a Lessons Learned from Offsets file
    When the user attempts to overwrite the Subsurface Lessons Learned from Offsets file
    Then the user overwrites the Subsurface Lessons Learned from Offsets file

  @subsurface-lessons-learned
  Scenario: Rename a Lessons Learned from Offsets file
    When the user clicks the Rename button for the second Subsurface Lessons Learned from Offsets file to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the Subsurface Lessons Learned from Offsets file is renamed to "TESTING DEMO"
