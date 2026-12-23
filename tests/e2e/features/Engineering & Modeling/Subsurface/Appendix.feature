Feature: Subsurface Appendix file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Subsurface > 6.250 (in) Section tab >
  #             Appendix section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections button and the Import / Editor toggle are not touched.

  Background:
    Given the user opens Subsurface for Appendix
    And the user selects the "6.250 (in) Section" tab for Subsurface Appendix
    And the user expands the Subsurface Appendix panel

  @subsurface-appendix
  Scenario: Delete all existing Appendix files
    Then the user deletes all existing Subsurface Appendix files

  @subsurface-appendix
  Scenario: Upload a file to the Appendix panel
    When the user uploads a file to Subsurface Appendix

  @subsurface-appendix
  Scenario: Cancel deleting an Appendix file
    Then the user cancels the Subsurface Appendix delete action

  @subsurface-appendix
  Scenario: Confirm deleting an Appendix file
    Then the user confirms the Subsurface Appendix delete action

  @subsurface-appendix
  Scenario: Upload a second Appendix file
    Then the user uploads a second file to Subsurface Appendix

  @subsurface-appendix
  Scenario: Upload an Appendix file to Schematic
    Then the user uploads a Subsurface Appendix file to Schematic

  @subsurface-appendix
  Scenario: Download the Appendix file
    When the user uploads a file to Subsurface Appendix
    Then the user downloads the Subsurface Appendix file

  @subsurface-appendix
  Scenario: Cancel overwriting an Appendix file
    When the user attempts to overwrite the Subsurface Appendix file
    Then the user cancels the Subsurface Appendix overwrite action

  @subsurface-appendix
  Scenario: Overwrite an Appendix file
    When the user attempts to overwrite the Subsurface Appendix file
    Then the user overwrites the Subsurface Appendix file

  @subsurface-appendix
  Scenario: Rename an Appendix file
    When the user clicks the Rename button for the second Subsurface Appendix file to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the Subsurface Appendix file is renamed to "TESTING DEMO"
