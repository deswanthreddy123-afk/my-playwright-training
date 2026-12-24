Feature: BHA Builder Hole Sections

  # Creating a case and adding components make persistent changes.
  # The component scenario continues an existing matching prefix without duplicates.
  Background:
    Given the user opens BHA Builder

  @bha-builder @hole-sections
  Scenario: Create a new case named Sensor
    When the user opens the Create New Case dialog
    And the user enters "Sensor" as the case name
    And the user clicks Create
    Then the "Sensor" case is shown in BHA Builder

  @bha-builder @hole-sections
  Scenario: Add the requested components to the Sensor case
    When the user loads the "Sensor" case
    And the user adds these BHA components:
      | Component                       |
      | 4 3/4" BAT Collar               |
      | 8" MRIL-WD                      |
      | 4 3/4" iStar Generator          |
      | 6 3/4" GEO-TAP                  |
      | 6 3/4" Geo-Tap IDS Power Collar |
    Then all requested BHA components are shown

  @bha-builder @hole-sections @bha-builder-bit
  Scenario: Add the 28 inch bit below the last MWD component
    When the user loads the "Sensor" case
    And the user adds the 28 inch 345W EBXT12R Halliburton bit below the last MWD
    Then the 28 inch bit is saved below the MWD components

  @bha-builder @hole-sections @bha-builder-case-type
  Scenario: Set the Sensor case type to Primary in the 28 inch section
    When the user opens the 28 inch hole section
    And the user selects "Primary" as the case type for "Sensor"
    Then the "Sensor" case has the saved case type "Primary"

  @bha-builder @hole-sections @bha-builder-copy-download
  Scenario: Copy the Sensor case
    When the user opens the 28 inch hole section
    And the user copies the "Sensor" case as "Copy of Sensor"
    Then the copied case "Copy of Sensor" is saved

  @bha-builder @hole-sections @bha-builder-copy-download
  Scenario: Download the Sensor case as Excel
    When the user opens the 28 inch hole section
    And the user downloads the "Sensor" case as Excel
    Then the case Excel file is downloaded
