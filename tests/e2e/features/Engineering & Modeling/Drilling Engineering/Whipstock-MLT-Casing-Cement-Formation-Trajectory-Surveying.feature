Feature: Whipstock / MLT - Casing / Cement / Formation / Trajectory Surveying checklist

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Drilling Engineering > 6.250 (in) Section tab >
  #             Whipstock / MLT - Casing / Cement / Formation / Trajectory Surveying section
  # In edit mode every question in all eight tabs is answered Yes, then Save is clicked.
  # The optional comment boxes and the Mark as Completed toggle are not touched.

  Background:
    Given the user opens Drilling Engineering for the Whipstock MLT checklist
    And the user selects the "6.250 (in) Section" tab for the Whipstock MLT checklist
    And the user expands the Whipstock MLT checklist panel

  @whipstock-mlt
  Scenario: Select Yes for every question in all eight tabs and save
    When the user clicks Edit on the Whipstock MLT checklist
    And the user selects Yes for every question in these tabs
      | Tab                                     | Questions |
      | Trajectory                              | 5         |
      | Surveying                               | 2         |
      | Casing/Cement                           | 3         |
      | Formation                               | 4         |
      | Window Quality                          | 4         |
      | Fallback                                | 1         |
      | MLT or Planned whipstock (if applicable) | 2         |
      | DES Verification Checklist              | 18        |
    And the user saves the Whipstock MLT checklist
    Then the saved Whipstock MLT checklist shows Yes for every question
