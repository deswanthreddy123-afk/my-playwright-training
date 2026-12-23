Feature: Subsurface Geosteering Pre-Job Planning file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Subsurface > 6.250 (in) Section tab >
  #             Geosteering Pre-Job Planning section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections button and the Import / Editor toggle are not touched.

  Background:
    Given the user opens Subsurface for Geosteering Pre-Job Planning
    And the user selects the "6.250 (in) Section" tab for Subsurface Geosteering Pre-Job Planning
    And the user expands the Subsurface Geosteering Pre-Job Planning panel

  @subsurface-geosteering
  Scenario: Delete all existing Geosteering Pre-Job Planning files
    Then the user deletes all existing Subsurface Geosteering Pre-Job Planning files

  @subsurface-geosteering
  Scenario: Upload a file to the Geosteering Pre-Job Planning panel
    When the user uploads a file to Subsurface Geosteering Pre-Job Planning

  @subsurface-geosteering
  Scenario: Cancel deleting a Geosteering Pre-Job Planning file
    Then the user cancels the Subsurface Geosteering Pre-Job Planning delete action

  @subsurface-geosteering
  Scenario: Confirm deleting a Geosteering Pre-Job Planning file
    Then the user confirms the Subsurface Geosteering Pre-Job Planning delete action

  @subsurface-geosteering
  Scenario: Upload a second Geosteering Pre-Job Planning file
    Then the user uploads a second file to Subsurface Geosteering Pre-Job Planning

  @subsurface-geosteering
  Scenario: Upload a Geosteering Pre-Job Planning file to Schematic
    Then the user uploads a Subsurface Geosteering Pre-Job Planning file to Schematic

  @subsurface-geosteering
  Scenario: Download the Geosteering Pre-Job Planning file
    When the user uploads a file to Subsurface Geosteering Pre-Job Planning
    Then the user downloads the Subsurface Geosteering Pre-Job Planning file

  @subsurface-geosteering
  Scenario: Cancel overwriting a Geosteering Pre-Job Planning file
    When the user attempts to overwrite the Subsurface Geosteering Pre-Job Planning file
    Then the user cancels the Subsurface Geosteering Pre-Job Planning overwrite action

  @subsurface-geosteering
  Scenario: Overwrite a Geosteering Pre-Job Planning file
    When the user attempts to overwrite the Subsurface Geosteering Pre-Job Planning file
    Then the user overwrites the Subsurface Geosteering Pre-Job Planning file

  @subsurface-geosteering
  Scenario: Rename a Geosteering Pre-Job Planning file
    When the user clicks the Rename button for the second Subsurface Geosteering Pre-Job Planning file to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the Subsurface Geosteering Pre-Job Planning file is renamed to "TESTING DEMO"
