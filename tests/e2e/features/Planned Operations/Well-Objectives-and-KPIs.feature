Feature: Well Objectives and KPIs file management

  # The 3D Plot "upload to Schematic" scenario performs an ordinary upload; the
  # corresponding scenario below does the same and does not verify a transfer.
  # The delete-all scenario removes every file in the selected subsection.

  Background:
    Given the user opens Planned Operations for Well Objectives and KPIs

  @well-objectives-kpis
  Scenario Outline: Delete all existing <section> files
    Given the user opens the "<section>" file subsection
    Then the user deletes all existing files in the planned operations subsection

    Examples:
      | section         |
      | Well Objectives |
      | Well KPI        |

  @well-objectives-kpis
  Scenario Outline: Upload a file to <section>
    Given the user opens the "<section>" file subsection
    When the user uploads a file to the planned operations subsection

    Examples:
      | section         |
      | Well Objectives |
      | Well KPI        |

  @well-objectives-kpis
  Scenario Outline: Cancel deleting a <section> file
    Given the user opens the "<section>" file subsection
    Then the user cancels deleting a file in the planned operations subsection

    Examples:
      | section         |
      | Well Objectives |
      | Well KPI        |

  @well-objectives-kpis
  Scenario Outline: Confirm deleting a <section> file
    Given the user opens the "<section>" file subsection
    Then the user confirms deleting a file in the planned operations subsection

    Examples:
      | section         |
      | Well Objectives |
      | Well KPI        |

  @well-objectives-kpis
  Scenario Outline: Upload a second <section> file
    Given the user opens the "<section>" file subsection
    Then the user uploads a second file to the planned operations subsection

    Examples:
      | section         |
      | Well Objectives |
      | Well KPI        |

  @well-objectives-kpis
  Scenario Outline: Upload a <section> file using the 3D Plot Schematic reference behavior
    Given the user opens the "<section>" file subsection
    When the user uploads a file to the planned operations subsection

    Examples:
      | section         |
      | Well Objectives |
      | Well KPI        |

  @well-objectives-kpis
  Scenario Outline: Download the <section> file
    Given the user opens the "<section>" file subsection
    When the user uploads a file to the planned operations subsection
    Then the user downloads the planned operations subsection file

    Examples:
      | section         |
      | Well Objectives |
      | Well KPI        |

  @well-objectives-kpis
  Scenario Outline: Cancel overwriting a <section> file
    Given the user opens the "<section>" file subsection
    When the user attempts to overwrite the planned operations subsection file
    Then the user cancels overwriting the planned operations subsection file

    Examples:
      | section         |
      | Well Objectives |
      | Well KPI        |

  @well-objectives-kpis
  Scenario Outline: Overwrite a <section> file
    Given the user opens the "<section>" file subsection
    When the user attempts to overwrite the planned operations subsection file
    Then the user overwrites the planned operations subsection file

    Examples:
      | section         |
      | Well Objectives |
      | Well KPI        |

  @well-objectives-kpis
  Scenario Outline: Rename a <section> file
    Given the user opens the "<section>" file subsection
    When the user starts renaming the second planned operations subsection file to "<newName>"
    And the user changes the file name to "<newName>" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the planned operations subsection file is renamed to "<newName>"

    Examples:
      | section         | newName                       |
      | Well Objectives | planned-objectives-renamed    |
      | Well KPI        | planned-kpi-renamed           |
