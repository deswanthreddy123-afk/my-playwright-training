Feature: Drilling Engineering DES Verification Checklist

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Drilling Engineering > 6.250 (in) Section tab >
  #             DES Verification Checklist section
  # In edit mode every question in the six tabs is answered Yes, then Save is clicked.
  # The Sign-Offs & Approvals tab, Sign Document and the comment boxes are not touched.

  Background:
    Given the user opens Drilling Engineering for the DES checklist
    And the user selects the "6.250 (in) Section" tab for the DES checklist
    And the user expands the Drilling Engineering DES checklist panel

  @drilling-engineering-des
  Scenario: Select Yes for every question in all six tabs and save
    When the user clicks Edit on the Drilling Engineering DES checklist
    And the user selects Yes for every question in these DES checklist tabs
      | Tab                 | Questions |
      | BHA                 | 14        |
      | T&D                 | 9         |
      | Wellplan Hydraulics | 8         |
      | MaxBHA              | 2         |
      | MaxBHA Equilibrium  | 2         |
      | Force               | 3         |
    And the user saves the Drilling Engineering DES checklist
    Then the saved Drilling Engineering DES checklist shows Yes for every question
