Feature: Surveying Program text editors

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Section: Survey Program panel on the Trajectory page, 6.250 (in) Section tab.
  #          Its Surveying Program part has two editors: Survey Tool / Supplier and
  #          Frequency / Comments. (The Operations page only shows them read-only.)
  # Existing text in an editor is deleted (and that deletion saved) before the new text is entered.
  # The other hole-section tabs, which hold their own text, and the Mark as Completed toggle are
  # not touched.

  Background:
    Given the user opens the Deswanth Design for Surveying Program
    And the user expands the Surveying Program panel
    And the user selects the "6.250 (in) Section" tab for Surveying Program

  @surveying-program
  Scenario: Enter the Kannada text in both Surveying Program editors, save both and translate them
    When the user enters "ಪೆದ್ದಿರೆಡ್ಡಿ ದೇಶವಂತ್ ರೆಡ್ಡಿ" in the Surveying Program "Survey Tool / Supplier" editor
    And the user clicks the empty area to save the Surveying Program "Survey Tool / Supplier" text
    And the user clicks Translate in the Surveying Program "Survey Tool / Supplier" editor
    Then the Surveying Program "Survey Tool / Supplier" editor shows the text translated to English
    When the user enters "ಪೆದ್ದಿರೆಡ್ಡಿ ದೇಶವಂತ್ ರೆಡ್ಡಿ" in the Surveying Program "Frequency / Comments" editor
    And the user clicks the empty area to save the Surveying Program "Frequency / Comments" text
    And the user clicks Translate in the Surveying Program "Frequency / Comments" editor
    Then the Surveying Program "Frequency / Comments" editor shows the text translated to English
    When the user reopens the Surveying Program panel from the saved design
    Then the saved text is shown in the Surveying Program "Survey Tool / Supplier" editor
    And the saved text is shown in the Surveying Program "Frequency / Comments" editor
