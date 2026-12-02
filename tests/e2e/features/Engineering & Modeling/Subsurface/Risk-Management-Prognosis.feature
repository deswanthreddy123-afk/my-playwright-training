Feature: Subsurface Risk Management + Prognosis risk rows

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Subsurface > 6.250 (in) Section tab >
  #             Risk Management + Prognosis section
  # Every field in the Add Row drawer is mandatory, so Add stays disabled until all are filled.
  # Each run adds one more risk row to the section.
  # The Generate Risks, Copy to Sections and Copy to Domains buttons and the Mark as Completed
  # toggle are not touched.

  Background:
    Given the user opens Subsurface for Risk Management + Prognosis
    And the user selects the "6.250 (in) Section" tab for Subsurface Risk Management + Prognosis
    And the user expands the Subsurface Risk Management + Prognosis panel

  @subsurface-risk-management
  Scenario: Add a risk row with every mandatory field filled
    When the user clicks Add Row in Subsurface Risk Management + Prognosis
    And the user enters "SAMPLE" in the Subsurface Risk field
    And the user enters "TEST" in the Subsurface Consequences field
    And the user sets the Subsurface "Initial RPC" to severity "II — Significant" and probability "E — Extremely Improbable"
    And the user edits and confirms the Subsurface Prevention text "123456"
    And the user edits and confirms the Subsurface Mitigation text "ABCDEFGHIJ"
    Then the Subsurface Add button is disabled while the Residual RPC is not set
    When the user sets the Subsurface "Residual RPC" to severity "IV — Negligible" and probability "A — Frequent"
    Then the Subsurface Add button is enabled
    When the user clicks Add in Subsurface Risk Management + Prognosis
    Then the new risk row is shown in the Subsurface Risk Management + Prognosis table
