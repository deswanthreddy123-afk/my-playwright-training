Feature: Well Details Well Tier Rank Survey

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Well Details > Well Tier Rank Survey section
  # The CWR Required toggle, the Clear button and the Reasons for Well Tier Rank editor are not touched.

  Background:
    Given the user opens Well Details for the Well Tier Rank Survey section
    And the user expands the Well Tier Rank Survey panel

  @well-tier-rank-survey
  Scenario: Answer No to all, fill in the Service History and save the survey
    When the user clicks the Edit button in the Well Tier Rank Survey
    And the user clicks No to all under "Halliburton Critical Well Criteria" in the Well Tier Rank Survey
    And the user clicks No to all under "Drilling Complexity" in the Well Tier Rank Survey
    Then every answer under "Halliburton Critical Well Criteria" in the Well Tier Rank Survey is No
    And every answer under "Drilling Complexity" in the Well Tier Rank Survey is No
    When the user selects "Yes" for "First Well in a Field?" under "Service History" in the Well Tier Rank Survey
    And the user selects "50-100" for "Sperry Drilling NPT Hours on Previous Well" under "Service History" in the Well Tier Rank Survey
    And the user selects "0" for "Number of TFFs on the Last Well" under "Service History" in the Well Tier Rank Survey
    Then the answer "Yes" is selected for "First Well in a Field?" under "Service History" in the Well Tier Rank Survey
    And the answer "50-100" is selected for "Sperry Drilling NPT Hours on Previous Well" under "Service History" in the Well Tier Rank Survey
    And the answer "0" is selected for "Number of TFFs on the Last Well" under "Service History" in the Well Tier Rank Survey
    When the user clicks the Save button in the Well Tier Rank Survey
    Then every answer under "Halliburton Critical Well Criteria" in the Well Tier Rank Survey is No
    And every answer under "Drilling Complexity" in the Well Tier Rank Survey is No
    And the answer "Yes" is selected for "First Well in a Field?" under "Service History" in the Well Tier Rank Survey
    And the answer "50-100" is selected for "Sperry Drilling NPT Hours on Previous Well" under "Service History" in the Well Tier Rank Survey
    And the answer "0" is selected for "Number of TFFs on the Last Well" under "Service History" in the Well Tier Rank Survey
