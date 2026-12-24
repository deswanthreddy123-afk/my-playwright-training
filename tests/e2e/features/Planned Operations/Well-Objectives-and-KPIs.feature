Feature: Well Objectives and KPIs file management

  # The 3D Plot "upload to Schematic" scenario performs an ordinary upload; the
  # corresponding scenarios below do the same and do not verify a transfer.
  # Delete-all scenarios remove every file in the selected subsection.

  Background:
    Given the user opens Planned Operations for Well Objectives and KPIs

  Rule: Well Objectives

    Background:
      Given the user opens the "Well Objectives" file subsection

    @well-objectives-kpis
    Scenario: Delete all existing Well Objectives files
      Then the user deletes all existing files in the planned operations subsection

    @well-objectives-kpis
    Scenario: Upload a file to Well Objectives
      When the user uploads a file to the planned operations subsection

    @well-objectives-kpis
    Scenario: Cancel deleting a Well Objectives file
      Then the user cancels deleting a file in the planned operations subsection

    @well-objectives-kpis
    Scenario: Confirm deleting a Well Objectives file
      Then the user confirms deleting a file in the planned operations subsection

    @well-objectives-kpis
    Scenario: Upload a second Well Objectives file
      Then the user uploads a second file to the planned operations subsection

    @well-objectives-kpis
    Scenario: Upload a Well Objectives file using the 3D Plot Schematic reference behavior
      When the user uploads a file to the planned operations subsection

    @well-objectives-kpis
    Scenario: Download the Well Objectives file
      When the user uploads a file to the planned operations subsection
      Then the user downloads the planned operations subsection file

    @well-objectives-kpis
    Scenario: Cancel overwriting a Well Objectives file
      When the user attempts to overwrite the planned operations subsection file
      Then the user cancels overwriting the planned operations subsection file

    @well-objectives-kpis
    Scenario: Overwrite a Well Objectives file
      When the user attempts to overwrite the planned operations subsection file
      Then the user overwrites the planned operations subsection file

    @well-objectives-kpis
    Scenario: Rename a Well Objectives file
      When the user starts renaming the second planned operations subsection file to "planned-objectives-renamed"
      And the user changes the file name to "planned-objectives-renamed" in the Rename File dialog
      And the user clicks Save in the Rename File dialog
      Then the planned operations subsection file is renamed to "planned-objectives-renamed"

  Rule: Well KPI

    Background:
      Given the user opens the "Well KPI" file subsection

    @well-objectives-kpis
    Scenario: Delete all existing Well KPI files
      Then the user deletes all existing files in the planned operations subsection

    @well-objectives-kpis
    Scenario: Upload a file to Well KPI
      When the user uploads a file to the planned operations subsection

    @well-objectives-kpis
    Scenario: Cancel deleting a Well KPI file
      Then the user cancels deleting a file in the planned operations subsection

    @well-objectives-kpis
    Scenario: Confirm deleting a Well KPI file
      Then the user confirms deleting a file in the planned operations subsection

    @well-objectives-kpis
    Scenario: Upload a second Well KPI file
      Then the user uploads a second file to the planned operations subsection

    @well-objectives-kpis
    Scenario: Upload a Well KPI file using the 3D Plot Schematic reference behavior
      When the user uploads a file to the planned operations subsection

    @well-objectives-kpis
    Scenario: Download the Well KPI file
      When the user uploads a file to the planned operations subsection
      Then the user downloads the planned operations subsection file

    @well-objectives-kpis
    Scenario: Cancel overwriting a Well KPI file
      When the user attempts to overwrite the planned operations subsection file
      Then the user cancels overwriting the planned operations subsection file

    @well-objectives-kpis
    Scenario: Overwrite a Well KPI file
      When the user attempts to overwrite the planned operations subsection file
      Then the user overwrites the planned operations subsection file

    @well-objectives-kpis
    Scenario: Rename a Well KPI file
      When the user starts renaming the second planned operations subsection file to "planned-kpi-renamed"
      And the user changes the file name to "planned-kpi-renamed" in the Rename File dialog
      And the user clicks Save in the Rename File dialog
      Then the planned operations subsection file is renamed to "planned-kpi-renamed"
