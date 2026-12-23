Feature: Appendix file management

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Drilling Engineering > 6.250 (in) Section tab >
  #             Appendix section
  # Upload file: testdata/Testing.jpg
  # The Copy to Sections button, the Import / Editor toggle and the Mark as Completed toggle
  # are not touched.

  Background:
    Given the user opens Drilling Engineering for Appendix
    And the user selects the "6.250 (in) Section" tab for Appendix
    And the user expands the Appendix panel

  @appendix
  Scenario: Delete all existing Appendix files
    Then the user deletes all existing Appendix files

  @appendix
  Scenario: Upload a file to the Appendix panel
    When the user uploads a file to Appendix

  @appendix
  Scenario: Cancel deleting an Appendix file
    Then the user cancels the Appendix delete action

  @appendix
  Scenario: Confirm deleting an Appendix file
    Then the user confirms the Appendix delete action

  @appendix
  Scenario: Upload a second Appendix file
    Then the user uploads a second file to Appendix

  @appendix
  Scenario: Upload an Appendix file to Schematic
    Then the user uploads an Appendix file to Schematic

  @appendix
  Scenario: Download the Appendix file
    When the user uploads a file to Appendix
    Then the user downloads the Appendix file

  @appendix
  Scenario: Cancel overwriting an Appendix file
    When the user attempts to overwrite the Appendix file
    Then the user cancels the Appendix overwrite action

  @appendix
  Scenario: Overwrite an Appendix file
    When the user attempts to overwrite the Appendix file
    Then the user overwrites the Appendix file

  @appendix
  Scenario: Rename an Appendix file
    When the user clicks the Rename button for the second Appendix file to rename it to "TESTING DEMO"
    And the user changes the file name to "TESTING DEMO" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the Appendix file is renamed to "TESTING DEMO"
