Feature: Operations Bridging Verification

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Operations > 6.250 (in) Section tab >
  #             Bridging Verification section
  # Each row is edited with its pencil (Edit) button in the "Edit Verification" form:
  # Verified Yes / No, Signature, then Save. Comments is optional and left empty.

  Background:
    Given the user opens Operations for the "Bridging Verification" section
    And the user selects the "6.250 (in) Section" tab for the "Bridging Verification" Operations section
    And the user expands the "Bridging Verification" Operations section panel

  @operations-bridging-verification
  Scenario: Edit the first Bridging Verification row
    When the user clicks the Edit button for the "BHA firmware compatibility" Bridging Verification row
    And the user selects "Yes" for Verified in the Bridging Verification form
    And the user enters "Sensor" as the Bridging Verification signature
    And the user clicks Save in the Bridging Verification form
    Then the "BHA firmware compatibility" Bridging Verification row shows Verified "Yes" and signature "Sensor"

  @operations-bridging-verification
  Scenario: Fill and save all five Bridging Verification rows
    When the user fills and saves each Bridging Verification row:
      | Bridging CP1-CP2-CP3                                  | Verified | Signature |
      | BHA firmware compatibility                            | Yes      | Sensor    |
      | Tools Kit (flow rates- signal strength- steerability) | Yes      | Sensor    |
      | BHA Pre-made items/lifting sub                        | No       | Sensor    |
      | Preparations of backup tools strategy                 | Yes      | Sensor    |
      | Extra support resources allocation                    | Yes      | Sensor    |
    Then all five Bridging Verification rows show the saved answers:
      | Bridging CP1-CP2-CP3                                  | Verified | Signature |
      | BHA firmware compatibility                            | Yes      | Sensor    |
      | Tools Kit (flow rates- signal strength- steerability) | Yes      | Sensor    |
      | BHA Pre-made items/lifting sub                        | No       | Sensor    |
      | Preparations of backup tools strategy                 | Yes      | Sensor    |
      | Extra support resources allocation                    | Yes      | Sensor    |
