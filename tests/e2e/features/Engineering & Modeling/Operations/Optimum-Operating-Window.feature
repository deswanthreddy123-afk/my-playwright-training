Feature: Operations Optimum Operating Window rows and files

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Operations > 6.250 (in) Section tab >
  #             Optimum Operating Window section
  # The section has an operating window table and one image/PDF uploader, each with its own Rule.
  # Upload file: testdata/Testing.jpg
  # The Add Row, Copy to Sections and Delete buttons, the Import / Editor toggle and the
  # Mark as Completed toggle are not touched.

  Background:
    Given the user opens Operations for Optimum Operating Window
    And the user selects the "6.250 (in) Section" tab for Operations Optimum Operating Window
    And the user expands the Operations Optimum Operating Window panel

  Rule: Operating window rows

    @operations-optimum-operating-window
    Scenario: Edit the Drilling ROP row and save it
      When the user clicks Edit on the "Drilling ROP" Operations operating window
      And the user fills the Operations operating window with units "ft/hr", min "10", max "50" and driver "Sensor"
      And the user saves the Operations operating window
      Then the "Drilling ROP" Operations row shows units "ft/hr", min "10", max "50" and driver "Sensor"

    @operations-optimum-operating-window
    Scenario: Fill all five operating window rows
      When the user edits and saves these Operations operating windows
        | Operating Window     | Units | Min | Max | Driver |
        | Drilling ROP         | ft/hr | 10  | 50  | Sensor |
        | Drilling RPM         | rpm   | 20  | 40  | Sensor |
        | Flow Rate            | gpm   | 30  | 60  | Sensor |
        | Mud Weight Drilling  | ppg   | 40  | 70  | Sensor |
        | WOB                  | klb   | 50  | 80  | Sensor |
      Then the Operations Optimum Operating Window table shows these rows
        | Operating Window     | Units | Min | Max | Driver |
        | Drilling ROP         | ft/hr | 10  | 50  | Sensor |
        | Drilling RPM         | rpm   | 20  | 40  | Sensor |
        | Flow Rate            | gpm   | 30  | 60  | Sensor |
        | Mud Weight Drilling  | ppg   | 40  | 70  | Sensor |
        | WOB                  | klb   | 50  | 80  | Sensor |

  Rule: File upload

    @operations-optimum-operating-window @operations-oow-files
    Scenario: Delete all existing Optimum Operating Window files
      Then the user deletes all existing Operations Optimum Operating Window files

    @operations-optimum-operating-window @operations-oow-files
    Scenario: Upload a file to the Optimum Operating Window panel
      When the user uploads a file to Operations Optimum Operating Window

    @operations-optimum-operating-window @operations-oow-files
    Scenario: Cancel deleting an Optimum Operating Window file
      Then the user cancels the Operations Optimum Operating Window delete action

    @operations-optimum-operating-window @operations-oow-files
    Scenario: Confirm deleting an Optimum Operating Window file
      Then the user confirms the Operations Optimum Operating Window delete action

    @operations-optimum-operating-window @operations-oow-files
    Scenario: Upload a second Optimum Operating Window file
      Then the user uploads a second file to Operations Optimum Operating Window

    @operations-optimum-operating-window @operations-oow-files
    Scenario: Upload an Optimum Operating Window file to Schematic
      Then the user uploads an Operations Optimum Operating Window file to Schematic

    @operations-optimum-operating-window @operations-oow-files
    Scenario: Download the Optimum Operating Window file
      When the user uploads a file to Operations Optimum Operating Window
      Then the user downloads the Operations Optimum Operating Window file

    @operations-optimum-operating-window @operations-oow-files
    Scenario: Cancel overwriting an Optimum Operating Window file
      When the user attempts to overwrite the Operations Optimum Operating Window file
      Then the user cancels the Operations Optimum Operating Window overwrite action

    @operations-optimum-operating-window @operations-oow-files
    Scenario: Overwrite an Optimum Operating Window file
      When the user attempts to overwrite the Operations Optimum Operating Window file
      Then the user overwrites the Operations Optimum Operating Window file

    @operations-optimum-operating-window @operations-oow-files
    Scenario: Rename an Optimum Operating Window file
      When the user clicks the Rename button for the second Operations Optimum Operating Window file to rename it to "TESTING DEMO"
      And the user changes the file name to "TESTING DEMO" in the Rename File dialog
      And the user clicks Save in the Rename File dialog
      Then the Operations Optimum Operating Window file is renamed to "TESTING DEMO"
