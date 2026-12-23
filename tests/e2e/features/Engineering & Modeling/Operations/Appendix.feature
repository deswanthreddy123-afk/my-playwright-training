Feature: Operations Appendix file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Operations > 6.250 (in) Section tab >
  #             Appendix section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections button and the Import / Editor toggle are not touched.

  Background:
    Given the user opens Operations for the "Appendix" section
    And the user selects the "6.250 (in) Section" tab for the "Appendix" Operations section
    And the user expands the "Appendix" Operations section panel

  @operations-appendix
  Scenario: Delete all existing Appendix files
    Then the user deletes all existing files in the "Appendix" Operations section

  @operations-appendix
  Scenario: Upload a file to the Appendix panel
    When the user uploads a file to the "Appendix" Operations section

  @operations-appendix
  Scenario: Cancel deleting an Appendix file
    Then the user cancels the delete action in the "Appendix" Operations section

  @operations-appendix
  Scenario: Confirm deleting an Appendix file
    Then the user confirms the delete action in the "Appendix" Operations section

  @operations-appendix
  Scenario: Upload a second Appendix file
    Then the user uploads a second file to the "Appendix" Operations section

  @operations-appendix
  Scenario: Upload an Appendix file to Schematic
    Then the user uploads a file to Schematic from the "Appendix" Operations section

  @operations-appendix
  Scenario: Download the Appendix file
    When the user uploads a file to the "Appendix" Operations section
    Then the user downloads the file from the "Appendix" Operations section

  @operations-appendix
  Scenario: Cancel overwriting an Appendix file
    When the user attempts to overwrite the file in the "Appendix" Operations section
    Then the user cancels the overwrite action in the "Appendix" Operations section

  @operations-appendix
  Scenario: Overwrite an Appendix file
    When the user attempts to overwrite the file in the "Appendix" Operations section
    Then the user overwrites the file in the "Appendix" Operations section

  @operations-appendix
  Scenario: Rename an Appendix file
    When the user clicks the Rename button for the second file in the "Appendix" Operations section to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the "Appendix" Operations section shows the file renamed to "TESTING DEMO"
