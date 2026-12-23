Feature: Well Prognosis and Seismic Trajectory file management

  # The 3D Plot Schematic reference uses an ordinary upload; it does not verify a transfer.
  # The first scenario deletes every existing file in this panel.
  # Other scenarios use test-specific file names.

  Background:
    Given the user opens Planned Operations for Well Prognosis and Seismic Trajectory
    And the user expands the Well Prognosis and Seismic Trajectory panel

  @well-prognosis-seismic-trajectory
  Scenario: Delete all existing Well Prognosis and Seismic Trajectory files
    Then the user deletes all existing Well Prognosis and Seismic Trajectory files

  @well-prognosis-seismic-trajectory
  Scenario: Upload a file to Well Prognosis and Seismic Trajectory
    When the user uploads a file to Well Prognosis and Seismic Trajectory

  @well-prognosis-seismic-trajectory
  Scenario: Cancel deleting a Well Prognosis and Seismic Trajectory file
    Then the user cancels deleting a Well Prognosis and Seismic Trajectory file

  @well-prognosis-seismic-trajectory
  Scenario: Confirm deleting a Well Prognosis and Seismic Trajectory file
    Then the user confirms deleting a Well Prognosis and Seismic Trajectory file

  @well-prognosis-seismic-trajectory
  Scenario: Upload a second Well Prognosis and Seismic Trajectory file
    Then the user uploads a second Well Prognosis and Seismic Trajectory file

  @well-prognosis-seismic-trajectory
  Scenario: Upload a Well Prognosis and Seismic Trajectory file using the 3D Plot Schematic reference behavior
    When the user uploads a file to Well Prognosis and Seismic Trajectory

  @well-prognosis-seismic-trajectory
  Scenario: Download the Well Prognosis and Seismic Trajectory file
    When the user uploads a file to Well Prognosis and Seismic Trajectory
    Then the user downloads the Well Prognosis and Seismic Trajectory file

  @well-prognosis-seismic-trajectory
  Scenario: Cancel overwriting a Well Prognosis and Seismic Trajectory file
    When the user attempts to overwrite the Well Prognosis and Seismic Trajectory file
    Then the user cancels overwriting the Well Prognosis and Seismic Trajectory file

  @well-prognosis-seismic-trajectory
  Scenario: Overwrite a Well Prognosis and Seismic Trajectory file
    When the user attempts to overwrite the Well Prognosis and Seismic Trajectory file
    Then the user overwrites the Well Prognosis and Seismic Trajectory file

  @well-prognosis-seismic-trajectory
  Scenario: Rename a Well Prognosis and Seismic Trajectory file
    When the user starts renaming the second Well Prognosis and Seismic Trajectory file to "planned-prognosis-renamed"
    And the user changes the file name to "planned-prognosis-renamed" in the Rename File dialog
    And the user clicks Save in the Rename File dialog
    Then the Well Prognosis and Seismic Trajectory file is renamed to "planned-prognosis-renamed"
