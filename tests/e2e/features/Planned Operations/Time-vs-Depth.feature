Feature: Planned Operations Time vs Depth

  # This adds a row to Deswanth Design1 and may change chained depths in other rows.
  # The reference starting depths must be editable for this scenario to run.
  # Hole Opener and Formations are blank in the reference; intervals are calculated.
  # The delete scenario creates and deletes only its own contingency row.

  @time-vs-depth
  Scenario: Add a 30 inch hole section with the reference values
    Given the user opens Planned Operations for Time vs Depth
    And the user expands the Time vs Depth panel
    When the user opens the Add Hole Section drawer
    And the user selects hole section "30.000" for Time vs Depth
    And the user enters the Time vs Depth values:
      | Field            | Value      |
      | Drilling hours   | 123456     |
      | Section hours    | 1234       |
      | Start MD         | 1236       |
      | End MD           | 123456     |
      | Start TVD        | 4561232    |
      | End TVD          | 1321324654 |
      | Days before      | 564        |
      | Days after       | 654654     |
      | Casing OD        | 32158      |
      | Casing depth MD  | 321546     |
      | Casing depth TVD | 6546546    |
    And the user selects mud type "BaraECD", temperature "150C to 175C" and HPM ZSPO "00001"
    And the user selects all available BHA items for Time vs Depth
    Then the Time vs Depth intervals are calculated as "122220" and "1316763422"
    When the user adds the Time vs Depth hole section
    Then the new Time vs Depth row is saved

  @time-vs-depth @time-vs-depth-unlock
  Scenario: Unlock the Time vs Depth delete buttons
    Given the user opens Planned Operations for Time vs Depth
    And the user expands the Time vs Depth panel
    When the user unlocks the Time vs Depth delete buttons
    Then the Time vs Depth delete buttons are enabled

  @time-vs-depth @time-vs-depth-delete
  Scenario: Delete a test-created Time vs Depth hole section
    Given the user opens Planned Operations for Time vs Depth
    And the user expands the Time vs Depth panel
    And the user creates a contingency hole section for deletion
    When the user unlocks the Time vs Depth delete buttons
    And the user deletes the test-created Time vs Depth hole section
    Then the test-created Time vs Depth hole section is deleted
